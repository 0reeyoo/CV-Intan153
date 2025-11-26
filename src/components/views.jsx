import React, { useEffect, useState } from "react";

export default function Views() {
  const [views, setViews] = useState(0);

  useEffect(() => {
    // Panggil file PHP untuk menambah view
    fetch("https://domainmu.com/update_views.php")
      .then((res) => res.json())
      .then((data) => setViews(data.views))
      .catch((err) => console.error("Gagal mengambil views:", err));
  }, []);

  return (
    <div className="views-counter" style={{ padding: "10px", textAlign: "center" }}>
      <p>Total Views: <strong>{views}</strong></p>
    </div>
  );
}
