# auto-activity

## Database Installation and Configuration (Only Two Steps)
1. Install MySQL or MariaDB. After installation, set the password for the `root` user to `admin`. If there is no `root` user, create a new `root` user.
2. After accessing the database, create a new database named `testautoactivity` (note that the database must be created).

## Starting the Project
0. This project requires Node.js version 8.5 or higher.
1. `git clone git@git.yqb.pub:operate/auto-activity.git`
2. To create database tables, run `npm run migrate`. Ensure that the database installation and configuration are completed first.
3. Start the server by running `npm run devserver`. (If you need to use `npm run start`, please install `nodemon` globally.)
4. Start the client by running `npm run dev`.

## Steps for Adding a New Template
1. A new template file needs to be added, such as in `templates/demos/dist/`.
2. Configure the sidebar for the template, such as in `src/components/xxxSetting.vue`.
3. Modify server-side files, such as `server/controllers/projectList.js`, near the comment `// New template path addition`.
4. Modify the preview component, such as `src/components/Preview.vue`, near the comment `// New template path addition`.
5. Modify the new project entry component, such as `src/components/AddProject.vue`, near the comment `// New template path addition`.
6. Modify the detail component, such as `src/components/DetailPage.vue`, near the four comments: `<!-- Component judgment -->`, `// Component reference`, `// Component addition`, and `// Specified file replacement`.

## Demos Template (For Reference Only)
1. The demos template implements functions including text replacement, text color modification, text background color modification, and data-words content management.
2. Image upload functionality.

## Newcomer Task (Each Person Creates Their Own Branch)
0. The task image is located at `doc/whoamI.jpg`.
1. Requirement 1: Upload a replacement image and update the black part in the "Who Am I" image.
2. Requirement 2: Place replaceable text below "Who Am I".

## Production Line Replacement Steps
1. Package the folder to be replaced into a `zip` file. Currently, only `server-0123.zip`, `dist-frame-0123.zip`, `dist-lottery-0123.zip`, `register-0123.zip`, and `getPrize-0123.zip` are supported.
2. Place the packaged folder into a folder named `aa0123`, package it into `aa0123.zip`, and upload it to the network directory `\\CNSH024735\homefolder$\shangwenlong652` via the cloud desktop in the non-standard environment.
3. Use the standard machine to copy the latest `aa0123.zip` from the network path to My Documents.
4. Upload the file to the server. On the standard machine, use the `git bash` command-line tool and enter the command `scp aa0123.zip wls81@10.59.30.195:/wls/wls81/Downloads` with the password `Paic#234`.
5. Access the server. On the standard machine, use the `git bash` command-line tool and enter the command `ssh wls81@10.59.30.195` with the same password as above.
6. Update the system. After accessing the server, use the following commands in sequence:


cd Download
mv aa0123.zip ../test/auto-activity/update/uncompressed
npm run update
npm run restartpm2:test

7. If the updated files include `server.zip`, ensure that the database password is empty. The database configuration file is `server/config/knexfile.js`.

## API

### Get Request APIs
1. Request project list: `/api/getAllProjects/:limit/:start/:isCount` with parameters for the number of projects per page, start position, and whether it is a `count`.
2. Request rule texts in the database: `/api/getRules/:pid` with the project ID as a parameter.
3. Request attributes in the database: `/api/getAttributes/:pid` with the project ID as a parameter.

### Post Request APIs
1. Request to create a new project: `/api/postCreateProject` with parameters `{name: project name, type: project type, password: project password}`.
2. Request to check password: `/api/postCheckPassword` with parameters `{pid: project ID, password: input password}`.
3. Request to upload an image: `api/UploadImg` with parameters:
```javascript
let formData = new FormData()
formData.append('uploadFile', file[0]) // Image file
formData.append('imgPath', path) // Image saving path
formData.append('imgId', imgId) // Image ID

Request to save and download a project: api/downloadProject with parameters:

const data = {
  path, // Project path
  substituteData, // Substitution data
  serverMatch, // Server lookup function
  serverReplace, // Server replacement function
  replaceFiles // Files to be replaced
}

Common NPM Commands

    Start the server: npm run start
    Start the client: npm run dev
    Synchronize the database: npm run migrate
    Package the client: npm run build
