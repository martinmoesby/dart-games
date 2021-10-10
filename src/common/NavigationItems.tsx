import React from "react";
import { Nav } from "react-bootstrap";

export interface INavigationItem {
    href:string, 
    title:string
}

export interface INavigationItems {
    linkclass:string,
    items?:INavigationItem[]
}

const NavigationItems:React.FC<INavigationItems> = (props) => {
   
    const links:INavigationItems = {
        linkclass:"text-start text-muted h3",
        items: []
      }
      const item:INavigationItem = {href:"/mickeymouse", title:"Mickey Mouse"};
      const item2:INavigationItem = {href:"/game501", title:"501"}
      links.items!.push(item);
      links.items!.push(item2);

    return (
      <Nav defaultActiveKey="/" className="flex-column">
        {links.items!.map((item, index) => {
          return (
            <Nav.Link href={item.href} eventKey={index} className={links.linkclass}>
              {item.title}
            </Nav.Link>
          );
        })}

        {/* <Nav.Link href="/game501" eventKey="link-2">
          <h5 className={props.linkclass}>501</h5>
        </Nav.Link> */}
      </Nav>
    );
  }

  export default NavigationItems;