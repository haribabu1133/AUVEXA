
import { GraduationCap } from "lucide-react";
import "./PageLoader.css";

export default function PageLoader() {
  return (
    <div className="page-loader">
      <div className="loader-content">
        <div className="loader-logo">
          <GraduationCap size={42} strokeWidth={1.5} />
        </div>

        <h1>AUVEXA</h1>
        <span className="loader-school-name">
          INTERNATIONAL SCHOOL
        </span>

        <div className="loader-line">
          <span></span>
        </div>

        <p>Inspiring Minds. Building Tomorrow.</p>
      </div>
    </div>
  );
}
