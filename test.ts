import { execSync } from 'child_process';
try {
  console.log(execSync('curl -sS https://bootstrap.pypa.io/get-pip.py | python3').toString());
  console.log(execSync('python3 -m pip install instaloader').toString());
} catch (e) {
  console.error(e.message);
}
