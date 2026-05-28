import React from 'react';
import { Bookmark } from 'lucide-react';
const Card = (props) => {
    // console.log(props.company)
    return (
        <div>
            <div className="card">
        <div className="top">
          <img src={props.brandLogo} alt="" />
          <button>save <Bookmark />
          </button>
        </div>

        <div className="center">
          <h3>{props.company} <span>{props.posted}</span></h3>
          <h2>{props.post}</h2>
          <div><h4>{props.tag}</h4>
          <h4>{props.tag}</h4></div>
        </div>

        <div className="botton">
          <div>
            <div><h3>{props.pay}</h3>
            <p>{props.location}</p>
            </div>
            <button>Apply Now</button>
          </div>
        </div>
      </div>
        </div>
    );
};

export default Card;