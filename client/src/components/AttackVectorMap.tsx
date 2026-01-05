import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

interface Props {
    transactions: any[];
}

const AttackVectorMap: React.FC<Props> = ({ transactions }) => {
    const svgRef = useRef<SVGSVGElement>(null);

    useEffect(() => {
        if (!svgRef.current) return;

        const svg = d3.select(svgRef.current);
        const width = 800;
        const height = 400;

        // Clear previous
        svg.selectAll("*").remove();

        // Map background - stylized grid
        const g = svg.append("g");

        // Grid lines
        for (let i = 0; i < width; i += 40) {
            g.append("line")
                .attr("x1", i).attr("y1", 0)
                .attr("x2", i).attr("y2", height)
                .attr("stroke", "rgba(255,255,255,0.03)")
                .attr("stroke-width", 1);
        }
        for (let i = 0; i < height; i += 40) {
            g.append("line")
                .attr("x1", 0).attr("y1", i)
                .attr("x2", width).attr("y2", i)
                .attr("stroke", "rgba(255,255,255,0.03)")
                .attr("stroke-width", 1);
        }

        // Central Hub (Home)
        const hub = { x: width / 2, y: height / 2 };
        g.append("circle")
            .attr("cx", hub.x)
            .attr("cy", hub.y)
            .attr("r", 6)
            .attr("fill", "#3b82f6")
            .attr("class", "animate-pulse shadow-[0_0_20px_#3b82f6]");

        g.append("circle")
            .attr("cx", hub.x)
            .attr("cy", hub.y)
            .attr("r", 15)
            .attr("fill", "none")
            .attr("stroke", "#3b82f6")
            .attr("stroke-width", 1)
            .attr("opacity", 0.5)
            .attr("class", "animate-ping");

        // Draw active transactions
        transactions.slice(0, 15).forEach((tx, i) => {
            // Map lat/lon to simplified coordinates
            const txX = (tx.location.lon + 180) * (width / 360);
            const txY = (90 - tx.location.lat) * (height / 180);

            const isBlocked = tx.status === 'BLOCKED';
            const color = isBlocked ? '#ef4444' : '#10b981';

            // Line to hub
            const line = g.append("path")
                .attr("d", `M ${txX} ${txY} Q ${(txX + hub.x) / 2} ${(txY + hub.y) / 2 - 50} ${hub.x} ${hub.y}`)
                .attr("stroke", color)
                .attr("stroke-width", 1)
                .attr("fill", "none")
                .attr("opacity", 0.4)
                .attr("stroke-dasharray", "1000")
                .attr("stroke-dashoffset", "1000")
                .transition()
                .duration(1500)
                .attr("stroke-dashoffset", 0);

            // Particle moving along line
            const particle = g.append("circle")
                .attr("r", 3)
                .attr("fill", color)
                .attr("class", isBlocked ? "shadow-[0_0_10px_#ef4444]" : "shadow-[0_0_10px_#10b981]");

            particle.append("animateMotion")
                .attr("path", `M ${txX} ${txY} Q ${(txX + hub.x) / 2} ${(txY + hub.y) / 2 - 50} ${hub.x} ${hub.y}`)
                .attr("dur", "2s")
                .attr("repeatCount", "indefinite");

            // Node point
            g.append("circle")
                .attr("cx", txX)
                .attr("cy", txY)
                .attr("r", 4)
                .attr("fill", color)
                .attr("opacity", 0.8);

            if (i === 0) { // Label for latest
                g.append("text")
                    .attr("x", txX + 8)
                    .attr("y", txY)
                    .attr("fill", "white")
                    .attr("font-size", "10px")
                    .attr("font-family", "monospace")
                    .text((tx.location.city || tx.location.name || "Unknown").toUpperCase());
            }
        });

    }, [transactions]);

    return (
        <svg ref={svgRef} className="w-full h-full" viewBox="0 0 800 400" />
    );
};

export default AttackVectorMap;
