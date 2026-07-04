const https = require('https');

const PAT = process.env.GITHUB_PAT || process.env.GITHUB_TOKEN;
if (!PAT) {
  console.error("Error: GITHUB_PAT or GITHUB_TOKEN environment variable is required.");
  process.exit(1);
}

function request(options, postData = null) {
  return new Promise((resolve, reject) => {
    const headers = {
      'User-Agent': 'Antigravity-Agent',
      'Authorization': `token ${PAT}`,
      'Accept': 'application/vnd.github.v3+json',
    };
    if (postData) {
      headers['Content-Type'] = 'application/json';
      headers['Content-Length'] = Buffer.byteLength(postData);
    }
    
    const req = https.request({
      hostname: 'api.github.com',
      headers,
      ...options
    }, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        let parsed = null;
        if (data) {
          try {
            parsed = JSON.parse(data);
          } catch (e) {
            parsed = data;
          }
        }
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          data: parsed
        });
      });
    });

    req.on('error', (err) => reject(err));
    if (postData) {
      req.write(postData);
    }
    req.end();
  });
}

async function listRepos() {
  console.log("Listing repositories...");
  let repos = [];
  let page = 1;
  while (true) {
    const res = await request({
      path: `/user/repos?per_page=100&page=${page}`,
      method: 'GET'
    });
    if (res.statusCode !== 200) {
      console.error("Failed to list repos:", res.statusCode, res.data);
      break;
    }
    if (!res.data || res.data.length === 0) {
      break;
    }
    repos = repos.concat(res.data);
    page++;
  }
  return repos;
}

async function createRepo(name) {
  console.log(`Creating repository: ${name}...`);
  const body = JSON.stringify({
    name: name,
    description: "Unified monorepo for the Drive Scraper project, containing both the frontend UI and the backend scraping service.",
    private: false,
    has_issues: true,
    has_projects: true,
    has_wiki: true
  });
  const res = await request({
    path: '/user/repos',
    method: 'POST'
  }, body);

  if (res.statusCode === 201) {
    console.log(`Successfully created repository: ${res.data.html_url}`);
    return res.data;
  } else {
    console.error(`Failed to create repository ${name}:`, res.statusCode, res.data);
    return null;
  }
}

async function deleteRepo(owner, repo) {
  console.log(`Deleting repository: ${owner}/${repo}...`);
  const res = await request({
    path: `/repos/${owner}/${repo}`,
    method: 'DELETE'
  });

  if (res.statusCode === 204) {
    console.log(`Successfully deleted repository: ${owner}/${repo}`);
    return true;
  } else {
    console.error(`Failed to delete repository ${owner}/${repo}:`, res.statusCode, res.data);
    return false;
  }
}

const action = process.argv[2];
const arg1 = process.argv[3];
const arg2 = process.argv[4];

async function main() {
  if (action === 'list') {
    const repos = await listRepos();
    console.log(`Found ${repos.length} repositories total.`);
    const matching = repos.filter(r => r.name.toLowerCase().includes('drive-scraper'));
    console.log("Drive-scraper related repos:");
    matching.forEach(r => {
      console.log(`- Name: ${r.name}, HTML URL: ${r.html_url}, Private: ${r.private}, Owner: ${r.owner.login}`);
    });
  } else if (action === 'create') {
    if (!arg1) {
      console.error("Usage: node github-helper.js create <repo_name>");
      process.exit(1);
    }
    await createRepo(arg1);
  } else if (action === 'delete') {
    if (!arg1 || !arg2) {
      console.error("Usage: node github-helper.js delete <owner> <repo_name>");
      process.exit(1);
    }
    await deleteRepo(arg1, arg2);
  } else {
    console.log("Commands: list, create <name>, delete <owner> <name>");
  }
}

main();
