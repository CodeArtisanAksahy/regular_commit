# Balsathi — 30% Worker Workflow Prototype

A warm, responsive React prototype for Anganwadi workers to record child-development observations and receive transparent early-screening guidance.

## Run

```bash
npm install
npm run dev
```

Open the URL shown by Vite. The demo login is pre-filled; submit it to enter the worker workspace.

## Demo flow

Open **Children → Riya Sharma → Add observation**, choose **Voice**, tap record (a reliable demo transcription is inserted), then analyse and save. The analysis appears with its rationale and recommendation; saving returns to Riya’s updated profile.

## Included

- Protected worker routes and a demo session in `localStorage`
- Dashboard, child search/status filter, child profiles, milestone and risk history
- Text, simulated speech-to-text, and basic image-file selection observation methods
- Observation persistence in `localStorage`, suitable as an offline-first foundation
- Explainable, configurable keyword rules in `assess()` in `src/main.jsx`

## Rule engine

The prototype checks the selected domain and observation keywords. Developmental-concern indicators produce **Needs Attention**; everyday positive skill indicators produce **On Track**; otherwise it returns **Monitor** and asks for a more detailed follow-up. It is deliberately a screening aid—not a diagnostic or ML model.

## Future backend schema

Move demo storage to PostgreSQL/Supabase with: `users`, `children`, `development_domains`, `milestones`, `observations`, `risk_assessments`, and `recommendations`. Link observations to children and assessments/recommendations to observations. Environment variables for that phase would include `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.

## Remaining

Production authentication, actual speech APIs, Supabase storage/sync, richer milestone configuration, parent/NGO/admin portals, and clinical validation remain out of scope for this milestone.

# 30_balsathi
# Balsathi web app

# regular_commit

# regular_deployment

## Run locally

```bash
npm install
npm run dev
```

## Docker

Build and run the production image:

```bash
docker build -t balsathi-web:latest .
docker run --rm -p 8080:80 balsathi-web:latest
```

Open `http://localhost:8080`.

## Kubernetes

Build and make the image available to your Kubernetes cluster, then apply the manifests:

```bash
kubectl apply -f k8s/
kubectl port-forward service/balsathi-web 8080:80
```

For a remote cluster, update `image: balsathi-web:latest` in `k8s/deployment.yaml` to your container registry image first.

## Focus Board with CI/CD

`task-tracker/` is a separate basic HTML, CSS, and JavaScript task tracker. Its GitHub Actions workflow builds on pull requests, then builds and publishes a container image to GitHub Container Registry whenever changes are merged to `main`.

To enable Kubernetes deployment, add the repository secret `KUBE_CONFIG_DATA` (a base64-encoded kubeconfig) and repository variable `DEPLOY_TO_KUBERNETES=true`. The workflow then deploys `task-tracker/k8s.yaml` after publishing the image.
