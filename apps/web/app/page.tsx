"use client";

import { Button, Card } from "@catalog-demo/ui";
import { formatDate, slugify } from "@catalog-demo/utils";

export default function HomePage() {
  const today = formatDate(new Date());
  const slug = slugify("Hello World!");

  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>catalog-demo catalog demo</h1>
      <p>
        Today is <strong>{today}</strong>
      </p>
      <p>
        Slugified: <code>{slug}</code>
      </p>

      <Card>
        <p>This card and button come from the workspace UI package.</p>
        <Button onClick={() => alert("Catalogs are awesome!")}>
          Click me
        </Button>
      </Card>
    </main>
  );
}
