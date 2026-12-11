function convertDate(date) {
    return date.split("T")[0];
}

async function repos() {
    const regex = /^[a-z0-9]+(-[a-z0-9]+)*$/i;
    if (process.argv.length !== 3 || !regex.test(process.argv[2]) || process.argv[2].length > 39) {
        console.error(`usage: repos.js <github-user>`);
        process.exitCode = 2;
        return;
    }
    let response;
    try {
        response = await fetch(
            `https://api.github.com/users/${process.argv[2]}/repos?sort=pushed&per_page=5`,
            { signal: AbortSignal.timeout(5000) }
        );
    } catch {
        console.error(`error: could not reach GitHub`);
        process.exitCode = 1;
        return;
    }
    if (!response.ok) {
        if (response.status === 404) console.error(`error: user ${process.argv[2]} not found`);
        else console.error(`error: GitHub answered ${response.status}`);
        process.exitCode = 1;
        return;
    }
    const results = await response.json();
    if (results.length === 0) {
        console.log("no public repositories");
        return;
    }
    for (const result of results) {
        const language = result["language"] === null ? "no language" : result["language"];
        const date = convertDate(result["pushed_at"]);
        console.log(`${result["name"]} · ${language} · ${date}`);
    }
}
