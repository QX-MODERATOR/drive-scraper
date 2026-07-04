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

async function listBranches(owner, repo) {
  console.log(`Listing branches for ${owner}/${repo}...`);
  let branches = [];
  let page = 1;
  while (true) {
    const res = await request({
      path: `/repos/${owner}/${repo}/branches?per_page=100&page=${page}`,
      method: 'GET'
    });
    if (res.statusCode !== 200) {
      console.error("Failed to list branches:", res.statusCode, res.data);
      break;
    }
    if (!res.data || res.data.length === 0) {
      break;
    }
    branches = branches.concat(res.data);
    page++;
  }
  return branches;
}

async function deleteRef(owner, repo, ref) {
  console.log(`Deleting ref refs/${ref} on ${owner}/${repo}...`);
  // ref should be like heads/branch-name
  const encodedRef = encodeURI(ref);
  const res = await request({
    path: `/repos/${owner}/${repo}/git/refs/${encodedRef}`,
    method: 'DELETE'
  });

  if (res.statusCode === 204) {
    console.log(`Successfully deleted ref refs/${ref}`);
    return true;
  } else {
    console.error(`Failed to delete ref refs/${ref}:`, res.statusCode, res.data);
    return false;
  }
}

async function cleanBranches(owner, repo) {
  const branches = await listBranches(owner, repo);
  console.log(`Found ${branches.length} branches.`);
  for (const branch of branches) {
    if (branch.name === 'main') {
      console.log(`Keeping branch: ${branch.name}`);
      continue;
    }
    console.log(`Found branch to delete: ${branch.name}`);
    await deleteRef(owner, repo, `heads/${branch.name}`);
  }
}

const action = process.argv[2];
const arg1 = process.argv[3];
const arg2 = process.argv[4];

async function main() {
  if (action === 'clean-branches') {
    if (!arg1 || !arg2) {
      console.error("Usage: GITHUB_PAT=... node github-helper.js clean-branches <owner> <repo>");
      process.exit(1);
    }
    await cleanBranches(arg1, arg2);
  } else {
    console.log("Helper CLI. Available actions: clean-branches <owner> <repo>");
  }
}

main();
