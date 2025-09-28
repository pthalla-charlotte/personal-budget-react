import React, { useEffect, useRef } from "react";
import * as d3 from "d3";

function D3Chart({ budget }) {
  const ref = useRef();

  useEffect(() => {
    if (!budget.length) return;

    
    d3.select(ref.current).selectAll("*").remove();

    const width = 500;
    const height = 300;
    const margin = { top: 30, right: 30, bottom: 40, left: 50 };

    const svg = d3
      .select(ref.current)
      .append("svg")
      .attr("width", width)
      .attr("height", height);

    
    const x = d3
      .scaleBand()
      .domain(budget.map((d) => d.title))
      .range([margin.left, width - margin.right])
      .padding(0.2);

    const y = d3
      .scaleLinear()
      .domain([0, d3.max(budget, (d) => d.budget)]) // max budget
      .nice()
      .range([height - margin.bottom, margin.top]);

    // X Axis
    svg
      .append("g")
      .attr("transform", `translate(0,${height - margin.bottom})`)
      .call(d3.axisBottom(x));

    // Y Axis
    svg
      .append("g")
      .attr("transform", `translate(${margin.left},0)`)
      .call(d3.axisLeft(y));

    
    svg
      .selectAll("rect")
      .data(budget)
      .enter()
      .append("rect")
      .attr("x", (d) => x(d.title))
      .attr("y", (d) => y(d.budget))
      .attr("width", x.bandwidth())
      .attr("height", (d) => y(0) - y(d.budget))
      .attr("fill", "teal");

    
    svg
      .selectAll("text.label")
      .data(budget)
      .enter()
      .append("text")
      .attr("class", "label")
      .attr("x", (d) => x(d.title) + x.bandwidth() / 2)
      .attr("y", (d) => y(d.budget) - 5)
      .attr("text-anchor", "middle")
      .style("font-size", "12px")
      .text((d) => `$${d.budget}`);
  }, [budget]);

  return (
    <div
      ref={ref}
      style={{
        display: "flex",
        justifyContent: "center",
        padding: "20px",
      }}
    />
  );
}

export default D3Chart;
