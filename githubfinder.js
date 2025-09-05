githubForm.onsubmit = async e => {
  e.preventDefault();
  let user = document.getElementById('username').value;
  let box = document.getElementById('result');

  if (!user) return box.innerHTML = "Enter a username";

  try {
    const a = await fetch(`https://api.github.com/users/${user}`)
    // console.log(a) dont get anything from that
    let d = await a.json();
    console.log(d) //but this will rpint aoutupt
    if (d.message) return box.innerHTML = "User not found";

    box.innerHTML = `
      <div>
        <img src="${d.avatar_url}" width="100">
        <h2>${d.login}</h2>
        <p>${d.bio}</p>
        <p>Repos: ${d.public_repos}, Followers: ${d.followers}, Following: ${d.following}</p>
        <a href="${d.html_url}" target="_blank">Profile</a>
      </div>`;
  } catch {
    box.innerHTML = "Error loading user";
  }
};
