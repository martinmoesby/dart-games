import React from "react";
import { Offcanvas } from "react-bootstrap";

export interface ISlideInPaneProps {
    position : "LEFT"|"RIGHT",
    show:boolean,
    onHide():void,
    title:string,
}

const SlideInPane:React.FC<ISlideInPaneProps> = props => {


return (
  <React.Fragment>
    <Offcanvas
      show={props.show}
      onHide={() => props.onHide()}
      backdropClassName="bg-black"
      placement={props.position === "LEFT" ? "start" : "end"}
    >
      <Offcanvas.Header
        closeButton
        className="bg-dark text-light"
        closeVariant="white"
      >
        <Offcanvas.Title>{props.title}</Offcanvas.Title>
      </Offcanvas.Header>

      <Offcanvas.Body className="bg-dark text-light">
        {props.children}
      </Offcanvas.Body>
    </Offcanvas>
  </React.Fragment>
);

}

export default SlideInPane;