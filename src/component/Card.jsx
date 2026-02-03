import { useState } from "react";
import "./Card.css";
import ConfiramationModal from "./ConfiramationModel";

const Card = (props) => {
  const loggedInData = JSON.parse(localStorage.getItem("logInData"));

  return (
    <>
      <div className="card">
        {/* parent click */}
        <div className="icon-center" onClick={props.onRedirect}>
          <img
            src={
              props.image
                ? props.image
                : `https://picsum.photos/id/${props.id}/500/300`
            }
            alt=""
          />

          <div>
            <div className="card-content">
              <h1>{props.title}</h1>
              <p>
                {props.desc.length > 100
                  ? props.desc.substring(0, 100) + "..."
                  : props.desc}
              </p>
            </div>

            {loggedInData?.role === "Admin" ? (
              <div className="card-btn">
                {props.from !== "explore" && (
                  <>
                    <button
                      className="btn-edt"
                      onClick={(e) => {
                        e.stopPropagation(); // 🔥 IMPORTANT
                        props.onEdit();
                      }}
                    >
                      Edit
                    </button>

                    <button
                      className="btn-dlt"
                      onClick={(e) => {
                        e.stopPropagation(); // 🔥 IMPORTANT
                        props.onDelete();
                      }}
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </>
  );
};

export default Card;