# Ak_Resume_Creater_App
you can creat resume in 2 minites. 

## Netlify deployment

The React/Vite app lives in `Ak-resume-creator/`. The root `netlify.toml`
installs dependencies with `npm install --include=dev` so Vite is available
even when a preview starts without dependencies. It then runs `npm run build`
in the app directory and publishes `Ak-resume-creator/dist/`.
