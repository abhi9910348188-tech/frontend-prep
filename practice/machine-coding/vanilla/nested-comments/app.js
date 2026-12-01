// Nested comments — requirements in README.md

const COMMENTS = [
  {
    "id": 1,
    "author": "Asha",
    "text": "Is React Server Components worth it for a dashboard?",
    "replies": [
      {
        "id": 2,
        "author": "Ben",
        "text": "For the data-heavy parts, yes.",
        "replies": [
          {
            "id": 3,
            "author": "Asha",
            "text": "What about filters that need client state?",
            "replies": []
          }
        ]
      },
      {
        "id": 4,
        "author": "Divya",
        "text": "Measure first.",
        "replies": []
      }
    ]
  },
  {
    "id": 5,
    "author": "Elif",
    "text": "Good virtualization library?",
    "replies": [
      {
        "id": 6,
        "author": "Farid",
        "text": "TanStack Virtual.",
        "replies": []
      }
    ]
  }
];

const app = document.getElementById("app");

// Start here.
app.textContent = "Not built yet.";
