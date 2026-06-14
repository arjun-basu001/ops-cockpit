# 🛰️ Telemetry Ingestion Pipeline: NanoClaw & Hermes

Distributed container status is kept in sync via dual ingestion daemons optimized for speed and high telemetry integrity.

## 1. NanoClaw Container Agent

**NanoClaw** is a lightweight, containerized sidecar daemon engineered in Rust that monitors pod execution contexts, process threads, and namespace memory allocations.

### cgroup Namespace Mapping

The daemon constantly inspects the Linux control group structure (`cgroups`) inside the kernel boundary:
- Path monitored: `/sys/fs/cgroup/cpu` and `/sys/fs/cgroup/memory`
- It maps active namespace nodes within the container envelope to detect leaks or thread lockups before runtime failures propagate.

### Cryptographic Egress Signing

Before dispatching collected telemetry streams, NanoClaw performs an edge encryption handshake:
- Telemetry payload hashes are signed using local hardware enclave keys.
- Egress dispatch occurs via TLS 1.3 streams to prevent tampering or payload spoofing in transit.

---

## 2. Hermes Ingestion Bus

The **Hermes Ingestion Bus** is a sub-millisecond, memory-mapped message highway engineered for raw logging throughput (supporting up to 12,000 ingest strings/sec).

### Memory-Mapped Ring-Buffer

Hermes utilizes an asynchronous ring-buffer (circular queue) layout stored in memory-mapped files (`mmap`):
- Eliminates context-switching overhead between user and kernel space.
- Prevents event loss if the analytical warehouse encounters write backpressure or node-routing delays.
- Decouples writers from readers, ensuring that telemetry logging never adds latency to active checkout or gateway APIs.

### Transaction Journaling

For the payment gateway gateway bridges, Hermes feeds real-time transactional journals into the SRE consoles. This permits incident responders to review authorization responses from providers (like Stripe or Adyen) in real time.
