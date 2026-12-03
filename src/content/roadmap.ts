export type RoadmapStatus = "Planned" | "In development" | "Completed";

export type RoadmapItem = {
  title: string;
  summary: string;
  status: RoadmapStatus;
};

export const roadmap: { category: string; items: RoadmapItem[] }[] = [
  {
    category: "Core foundation",
    items: [
      {
        title: "Rust API and configuration foundation",
        summary:
          "The current Core candidate builds on the Rust API v3 foundation, SQLite-backed configuration, local JWT login and structured logging. Full legacy API compatibility is tracked separately.",
        status: "Completed",
      },
      {
        title: "Configuration and storage",
        summary:
          "Transactional configuration and disk, memory and S3 mounts are implemented, including bounded filesystem operations and HTTP range delivery.",
        status: "Completed",
      },
    ],
  },
  {
    category: "Processes and media",
    items: [
      {
        title: "FFmpeg process management",
        summary:
          "The single-node engine creates, probes, schedules and supervises FFmpeg jobs, with persisted desired state and reports. It requires external FFmpeg/FFprobe; implementation and automated verification are complete, while browser acceptance remains open.",
        status: "Completed",
      },
      {
        title: "Ingest and distribution",
        summary:
          "Disk, memory and S3 delivery, HTTP ranges, HLS/DASH, HTTP-FLV, viewer sessions, aliases, and RTMP/RTMPS/SRT integrations are implemented. Native transports require MediaMTX; live provider and first-party UI acceptance remain open.",
        status: "Completed",
      },
      {
        title: "Transcoding and media processing",
        summary:
          "FFmpeg jobs and HLS/DASH output are supported. Live playout status, reopening, source switching and keyframe retrieval require Castvane FFmpeg 9.1; error-frame operations and broader acceptance remain open.",
        status: "In development",
      },
    ],
  },
  {
    category: "API and operations",
    items: [
      {
        title: "Legacy API v3 compatibility",
        summary:
          "The candidate has contract tests, OpenAPI coverage and selected legacy v3 routes. Full parity and first-party UI acceptance remain open; historical third-party UI version gates are not a support claim. Castvane is independent and unaffiliated with datarhei.",
        status: "In development",
      },
      {
        title: "Authenticated GraphQL API",
        summary:
          "An authenticated, bounded GraphQL query surface covers selected discovery, process, report, probe, metrics and log operations. Full reference behavior remains open.",
        status: "In development",
      },
      {
        title: "Authentication and authorization",
        summary:
          "Local JWT login, managed identities, scoped policies, zones, Auth0 exchange and replicated account administration are implemented. Live Auth0 tenant acceptance and remaining legacy IAM differences are open.",
        status: "In development",
      },
      {
        title: "Observability",
        summary:
          "Health/readiness routes, resource and Prometheus metrics, bounded logs/events and audit history are implemented. Some reference-specific metrics and event details remain open.",
        status: "In development",
      },
    ],
  },
  {
    category: "Release and future work",
    items: [
      {
        title: "Security hardening",
        summary:
          "Request policies, process restrictions, managed TLS and optional ACME support are present. Security review and production validation remain ongoing work.",
        status: "In development",
      },
      {
        title: "Container distribution",
        summary:
          "Candidate workflows build native packages and Core-only OCI images with verification. Stable tags, registry promotion and a bundled FFmpeg image remain outstanding.",
        status: "In development",
      },
      {
        title: "Migration and recovery tooling",
        summary:
          "Offline migration for supported legacy configuration and state, integrity-checked backup and restore, and a CLI are implemented. Representative operator migrations, rollback and recovery acceptance remain open.",
        status: "In development",
      },
      {
        title: "Public documentation site",
        summary:
          "The Core repository contains API, deployment, Windows, migration, cluster and release guides. A hosted operator documentation site remains future work.",
        status: "In development",
      },
      {
        title: "Future web interface",
        summary:
          "A first-party web application has not been published. The Core candidate designates the Castvane UI as the supported UI when it ships; browser acceptance remains pending.",
        status: "Planned",
      },
      {
        title: "Clustered and distributed Core",
        summary:
          "Opt-in Raft clustering, mTLS membership, quorum-backed state and remote process deployment are implemented. Membership lifecycle, certificate rotation, cross-node workflows, recovery and real multi-host validation remain open.",
        status: "In development",
      },
    ],
  },
];
