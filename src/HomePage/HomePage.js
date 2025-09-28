import React from "react";
import "./HomePage.scss";

function HomePage() {
  const features = [
    {
      title: "Stay on track",
      text: "Do you know where you are spending your money? If you really stop to track it down, you would get surprised! Proper budget management depends on real data and this app will help you with that!",
    },
    {
      title: "Alerts",
      text: "What if your clothing budget ended? You will get an alert. The goal is to never go over the budget.",
    },
    {
      title: "Results",
      text: "People who stick to a financial plan, budgeting every expense, get out of debt faster! They also live happier lives since they spend without guilt or fear... because they know it is all accounted for.",
    },
    {
      title: "Free",
      text: "This app is free!!! And you are the only one holding your data!",
    },
  ];

  return (
    <main className="homepage">
      <section className="features">
        {features.map((feature, idx) => (
          <div key={idx} className="feature-card">
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </div>
        ))}
      </section>
    </main>
  );
}

export default HomePage;
