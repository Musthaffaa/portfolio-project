# DevOps Project Architecture

This diagram represents the complete AWS deployment and monitoring architecture.

```mermaid
flowchart TD
    A[GitHub Repository] --> B[AWS EC2 Portfolio Server]

    B --> C[Nginx Web Server]
    B --> D[Docker Container]
    B --> E[Node Exporter - Port 9100]

    E --> F[AWS EC2 Monitoring Server]

    F --> G[Prometheus - Port 9090]

    G --> H[Grafana - Port 3000]

    H --> I[Monitoring Dashboard]
```
