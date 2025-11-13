import React from "react";

export default function InfoCards() {
  return (
    <div className="container my-5">
      <div className="row text-center">
        <div className="col-md-4 mb-3">
          <div className="card h-100">
            <img src="https://picsum.photos/300/200?random=4" className="card-img-top" alt="..." />
            <div className="card-body">
              <h5 className="card-title">hola</h5>
              <p className="card-text">Dholaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa</p>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card h-100">
            <img src="https://picsum.photos/300/200?random=5" className="card-img-top" alt="..." />
            <div className="card-body">
              <h5 className="card-title">hola 2</h5>
              <p className="card-text">holaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa</p>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card h-100">
            <img src="https://picsum.photos/300/200?random=6" className="card-img-top" alt="..." />
            <div className="card-body">
              <h5 className="card-title">hola 3</h5>
              <p className="card-text">holaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
