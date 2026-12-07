
const BASE_URL = "https://api.github.com";

async function request(url) {
  const response = await fetch(url);

  if (!response.ok) {
    if (response.status === 403 || response.status === 429) {
      throw new Error("GitHub API rate limit reached. Please try later.");
    }

    if (response.status === 404) {
      throw new Error("Requested information was not found.");
    }

    throw new Error("GitHub API request failed.");
  }

  return response.json();
}

export async function searchRepositories({
  keyword,
  page = 1,
  perPage = 10,
  language = "",
  minStars = "",
  minForks = "",
  minSize = "",
  sort = "",
}) {
  const filters = [keyword.trim()];

  if (language) filters.push(`language:${language}`);
  if (minStars) filters.push(`stars:>=${minStars}`);
  if (minForks) filters.push(`forks:>=${minForks}`);
  if (minSize) filters.push(`size:>=${minSize}`);

  const params = new URLSearchParams({
    q: filters.join(" "),
    page: String(page),
    per_page: String(perPage),
  });

  if (sort) {
    params.set("sort", sort);
    params.set("order", "desc");
  }

  return request(`${BASE_URL}/search/repositories?${params}`);
}

export function getRepository(owner, repo) {
  return request(`${BASE_URL}/repos/${owner}/${repo}`);
}

export function getContributors(owner, repo) {
  return request(`${BASE_URL}/repos/${owner}/${repo}/contributors?per_page=10`);
}

export function getBranches(owner, repo) {
  return request(`${BASE_URL}/repos/${owner}/${repo}/branches?per_page=10`);
}

export function getLanguages(owner, repo) {
  return request(`${BASE_URL}/repos/${owner}/${repo}/languages`);
}

export async function searchUsers(keyword, page = 1) {
  const params = new URLSearchParams({
    q: keyword,
    page: String(page),
    per_page: "10",
  });

  return request(`${BASE_URL}/search/users?${params}`);
}

export function getUser(username) {
  return request(`${BASE_URL}/users/${username}`);
}
