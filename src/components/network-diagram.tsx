import { Home, RadioTower, Server } from "lucide-react";

// Responsive illustration of the hybrid network: core -> street cabinets -> homes.
// Built with HTML/CSS (not a scaled SVG) so text stays readable at every width.
export function NetworkDiagram({ className = "" }: { className?: string }) {
  return (
    <div className={`dch-net ${className}`} role="group" aria-label="Network diagram: core network, street cabinets, then homes with broadband and cable TV">
      <div className="dch-net-node dch-net-core">
        <Server aria-hidden="true" />
        <div><b>Core network</b><span>Fibre + cable head-end</span></div>
      </div>
      <div className="dch-net-link" aria-hidden="true"><i /></div>
      <div className="dch-net-row dch-net-cabinets">
        {["Street cabinet A", "Street cabinet B"].map((n) => (
          <div key={n} className="dch-net-node">
            <RadioTower aria-hidden="true" />
            <div><b>{n}</b><span>Fibre to your area</span></div>
          </div>
        ))}
      </div>
      <div className="dch-net-link" aria-hidden="true"><i /></div>
      <div className="dch-net-row dch-net-homes">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="dch-net-home">
            <Home aria-hidden="true" />
            <span>Home {n}</span>
          </div>
        ))}
      </div>
      <p className="dch-net-caption"><b>Up to 1 Gbps</b> to every home · broadband + cable TV on one line</p>
    </div>
  );
}
