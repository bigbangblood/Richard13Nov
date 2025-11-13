
import React from "react";

export default function ContentSection() {
  return (
    <div className="container my-5">
      <div className="row align-items-center">
        <div className="col-md-6">
          <img src="https://picsum.photos/600/400?random=7" className="img-fluid rounded" alt="..." />
        </div>
        <div className="col-md-6">
          <h2>hola  </h2>
          <p>
            holaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
            holaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
            holaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
          </p>
          <button className="btn btn-primary">Leer más</button>
        </div>
      </div>
    </div>
  );
}