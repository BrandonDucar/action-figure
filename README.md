# 🧸 Product Sam: AI-Driven Product Coach Action Figure

Welcome to the **Product Sam Action Figure** showcase project! This repository contains the high-resolution, photorealistic digital artwork of the custom desk companion toy set, as well as a beautiful, interactive web interface to explore its features.

![Product Sam Action Figure](product_sam_action_figure.png)

## 📦 What's Inside the Box?

Product Sam is packaged in a clear blister pack against a sleek, light blue card backing. His essential product coach equipment is sealed in individual blisters alongside the figure:

1. **🧑‍💼 Action Figure Sam**: 7-inch articulated vinyl model wearing a stylish blazer and casual tee.
2. **💻 Mini Laptop**: For handling those P0 backlog issues and system configurations.
3. **☕ 'Primo' Coffee Mug**: Keeps Sam energized during endless roadmap meetings.
4. **📝 Post-It Notes**: Essential yellow sticky notes for design sprints and journey maps.
5. **📊 'Vision' Dashboard**: High-fidelity chart trending up and right to keep the team aligned on key metrics.

---

## 🚀 How to Publish this Project to GitHub

Since direct API authorization is missing or requires a manual token, you can easily link and push this local repository to your GitHub account using these steps:

### Step 1: Create a GitHub Repository
Go to [GitHub](https://github.com/new) and create a new repository:
- **Repository Name**: `action-figure`
- **Visibility**: Public or Private (your choice)
- **Do not initialize with a README, .gitignore, or license** (as we have already created them locally).

### Step 2: Configure Git locally (if not already set)
Open your terminal in the directory `/home/nuc/dream-net/action-figure` and run:
```bash
# Configure your local git user profile for this repository
git config user.name "Brandon Ducar"
git config user.email "your-email@example.com"
```

### Step 3: Link and Push the Repository
Run the following commands in the `/home/nuc/dream-net/action-figure` directory:
```bash
# Set primary branch to main
git branch -M main

# Link the local repository to your newly created GitHub repository
# (Swap with SSH URL if you use SSH key auth: git@github.com:BrandonDucar/action-figure.git)
git remote add origin https://github.com/BrandonDucar/action-figure.git

# Stage all files
git add .

# Create the initial commit
git commit -m "feat: initial commit of Product Sam showcase app and assets"

# Push main to origin
git push -u origin main
```

---

## 💻 Running the Showcase Locally
To view the beautiful, responsive showcase page:
1. Open the `/home/nuc/dream-net/action-figure/index.html` file directly in any modern browser.
2. Or run a simple HTTP server in the project folder:
   ```bash
   npx serve .
   ```
