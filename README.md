# AWS Elastic Beanstalk Node.js Demo

A lightweight Express.js application created to practice deploying web applications on **AWS Elastic Beanstalk**. The project demonstrates the complete deployment workflow, from packaging the application to monitoring its health after deployment.

---

## What This Project Demonstrates

This project covers the fundamentals of deploying a Node.js application with Elastic Beanstalk, including:

* Deploying an Express application
* Creating an Elastic Beanstalk environment
* Configuring IAM roles
* Setting up application health checks
* Deploying new application versions
* Viewing environment logs
* Cleaning up AWS resources

---

## Built With

* Node.js
* Express.js
* AWS Elastic Beanstalk

---

## Project Files

```text
eb-demo-app/
│── app.js          # Main application
│── package.json    # Project dependencies
│── Procfile        # Startup command for Elastic Beanstalk
└── README.md
```

---

## Requirements

Before getting started, make sure you have:

* Node.js 18 or newer
* npm
* An AWS account (Free Tier works fine)

---

## Running the Application Locally

Install the project dependencies:

```bash
npm install
```

Start the application:

```bash
node app.js
```

The application will be available at:

```text
http://localhost:8080
```

Local test:

![Local Deployment](images/eb1.png)

---

# Deploying to AWS Elastic Beanstalk

## Package the Application

Create a deployment archive containing the required project files.

```bash
zip -r eb-demo-app.zip app.js package.json Procfile
```

If the `zip` command isn't installed on Windows, you can install it with Chocolatey:

```powershell
choco install zip -y
```

> **Note:** Leave out the `node_modules` folder. Elastic Beanstalk automatically installs project dependencies during deployment.

---

## Create the Elastic Beanstalk Environment

Inside the AWS Management Console:

1. Open **Elastic Beanstalk**.
2. Choose **Create application**.
3. Enter an application name.
4. Select **Web server environment**.
5. Choose the latest **Node.js** platform.
6. Upload the deployment ZIP file.
7. Select the **Single instance** preset if using the AWS Free Tier.
8. Continue through the remaining configuration pages using the default settings unless customization is needed.
9. Create the environment.

Provisioning usually takes several minutes.

---

## IAM Configuration

One issue I encountered during deployment was missing IAM permissions. Elastic Beanstalk requires both a service role and an EC2 instance profile before the environment can launch successfully.

Configured IAM roles:

![IAM Roles](images/eb5.png)

Service role permissions:

![Service Role](images/eb6.png)

EC2 instance profile permissions:

![EC2 Role](images/eb7.png)

---

## Verify the Deployment

After the environment status changes to **Healthy (Green)**, open the application URL from the Elastic Beanstalk dashboard.

Environment health:

![Health Status](images/eb2.png)

Running application:

![Elastic Beanstalk Deployment](images/eb4.png)

---

# Configure Health Checks

To use the application's health endpoint:

1. Open **Configuration**.
2. Select **Instance traffic and scaling**.
3. Edit the default process.
4. Set the health check path to:

```text
/health
```

5. Save the changes.

---

# Deploying Future Updates

Whenever changes are made:

Create a new deployment package.

```bash
zip -r eb-demo-app-v2.zip app.js package.json Procfile
```

Then:

1. Open your Elastic Beanstalk environment.
2. Select **Upload and deploy**.
3. Upload the new archive.
4. Give it a version label.
5. Deploy.

Elastic Beanstalk replaces the running application with the updated version.

---

# Viewing Application Logs

Logs can be downloaded directly from the environment dashboard.

1. Open **Logs**.
2. Select **Request logs**.
3. Generate a **Full** log bundle.
4. Download the archive for troubleshooting or debugging.

---

# Optional: Custom Domain

To use your own domain name, register or transfer a domain into **Amazon Route 53** (or another DNS provider), then create the appropriate DNS records pointing to your Elastic Beanstalk environment.

---

# Resource Cleanup

To avoid unnecessary AWS charges after testing:

1. Terminate the Elastic Beanstalk environment.
2. Delete the application if it is no longer needed.

Removing both resources ensures the environment stops incurring costs.

---

## License

This project is available under the MIT License.
