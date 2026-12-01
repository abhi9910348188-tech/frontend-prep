/** Sample data for builds that need a tree. Copy and change freely. */

// ---------- Day 4: file explorer ----------

export interface FileNode {
  id: string;
  name: string;
  type: "folder" | "file";
  children?: FileNode[];
}

export const FILE_TREE: FileNode = {
  id: "root",
  name: "my-app",
  type: "folder",
  children: [
    {
      id: "src",
      name: "src",
      type: "folder",
      children: [
        { id: "app", name: "App.tsx", type: "file" },
        { id: "main", name: "main.tsx", type: "file" },
        {
          id: "components",
          name: "components",
          type: "folder",
          children: [
            { id: "button", name: "Button.tsx", type: "file" },
            { id: "modal", name: "Modal.tsx", type: "file" },
            { id: "empty", name: "empty-folder", type: "folder", children: [] },
          ],
        },
      ],
    },
    { id: "public", name: "public", type: "folder", children: [{ id: "favicon", name: "favicon.svg", type: "file" }] },
    { id: "pkg", name: "package.json", type: "file" },
    { id: "readme", name: "README.md", type: "file" },
  ],
};

// ---------- Day 9: nested comments ----------

export interface Comment {
  id: number;
  author: string;
  text: string;
  replies: Comment[];
}

export const COMMENTS: Comment[] = [
  {
    id: 1,
    author: "Asha",
    text: "Is React Server Components worth it for a dashboard?",
    replies: [
      {
        id: 2,
        author: "Ben",
        text: "For the data-heavy parts, yes. Less JS shipped.",
        replies: [{ id: 3, author: "Asha", text: "What about filters that need client state?", replies: [{ id: 4, author: "Chen", text: "Keep those as client components inside a server shell.", replies: [] }] }],
      },
      { id: 5, author: "Divya", text: "Depends on your hosting. Measure first.", replies: [] },
    ],
  },
  { id: 6, author: "Elif", text: "Anyone have a good virtualization library recommendation?", replies: [{ id: 7, author: "Farid", text: "TanStack Virtual.", replies: [] }] },
];

// ---------- Day 12: nested checkbox tree ----------

export interface CheckNode {
  id: string;
  label: string;
  children?: CheckNode[];
}

export const PERMISSIONS: CheckNode[] = [
  {
    id: "billing",
    label: "Billing",
    children: [
      { id: "billing.view", label: "View invoices" },
      { id: "billing.pay", label: "Pay invoices" },
      { id: "billing.export", label: "Export", children: [{ id: "billing.export.csv", label: "CSV" }, { id: "billing.export.pdf", label: "PDF" }] },
    ],
  },
  {
    id: "users",
    label: "Users",
    children: [
      { id: "users.invite", label: "Invite" },
      { id: "users.remove", label: "Remove" },
    ],
  },
  { id: "audit", label: "Audit log" },
];
