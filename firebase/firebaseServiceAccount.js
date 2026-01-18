import fs from "fs";
import path from "path";

const serviceAccountPath = path.resolve(
  "./firebase/firebaseServiceAccount.json",
);
const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, "utf-8"));

export default serviceAccount;
