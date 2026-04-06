module.exports = {
  tutorialSidebar: [
    "index",
    {
      type: "category",
      label: "Landing zone",
      items: [
        {
          type: "doc",
          id: "aws-accounts",
          label: "Accounts Structure",
        },
        {
          type: "doc",
          id: "identity",
          label: "Users and Permissions",
        },
        {
          type: "doc",
          id: "network",
          label: "Network and DNS",
        },
      ],
    },
    {
      type: "category",
      label: "Platform",
      items: [
        {
          type: "category",
          label: "Containers",
          items: [
            "platform/ecs",
            "platform/eks",
          ],
        },
        {
          type: "doc",
          id: "platform/observability",
          label: "Self Hosted Observability",
        },
        {
          type: "category",
          label: "Software Delivery",
          link: { type: "doc", id: "cicd" },
          items: [
            "cicd/workflow",
            "cicd/runners",
            "cicd/oidc",
            "cicd/argocd",
          ],
        },
      ],
    },
    {
      type: "category",
      label: "Security",
      items: [
        "security/compliance",
        "security/defense-in-depth",
        "security/cloudtrail",
        "security/vpc-flow-logs",
      ],
    },
  ],
};
