const { execSync } = require('child_process');

try {
    const opts = { cwd: process.cwd() };
    console.log("Adding...");
    execSync('git add -A', opts);

    console.log("Committing...");
    try {
        execSync('git -c user.name="Vaibhav Gupta" -c user.email="vaibhav@gupta.com" commit -m "first commit"', opts);
    } catch (e) {
        if (!e.stdout.toString().includes('nothing to commit')) throw e;
    }

    console.log("Branching...");
    execSync('git branch -M main', opts);

    console.log("Pushing...");
    const res = execSync('git push -u origin main', opts);
    console.log(res.toString());
} catch (e) {
    console.error(e.message);
    if (e.stdout) console.error("STDOUT:", e.stdout.toString());
    if (e.stderr) console.error("STDERR:", e.stderr.toString());
}
