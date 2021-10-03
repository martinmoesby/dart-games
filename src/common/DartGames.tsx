import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
// import AdobeStock4 from '../images/AdobeStock_74500319.jpeg';
// import AdobeStock5 from '../images/AdobeStock_81005666.jpeg';
// import AdobeStock1 from '../images/AdobeStock_19711212.jpeg';
// import AdobeStock2 from '../images/AdobeStock_263449908.jpeg'
import AdobeStock3 from "../images/AdobeStock_453518764.jpeg";

const DartGames = () => {
  return (
    <React.Fragment>
      <Container className="text-white">
        {/*   <Carousel>
            <Carousel.Item className="text-center">
                    <img
                        className="d-block"
                        src={AdobeStock1}
                        alt="First slide"
                    />
              <Carousel.Caption>
                <h3>First slide label</h3>
                <p>
                  Nulla vitae elit libero, a pharetra augue mollis interdum.
                </p>
              </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
              <img
                className="d-block"
                src={AdobeStock2}
                alt="Second slide"
              />

              <Carousel.Caption>
                <h3>Second slide label</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
              <img
                className="d-block"
                src={AdobeStock3}
                alt="Third slide"
              />

              <Carousel.Caption>
                <h3>Third slide label</h3>
                <p>
                  Praesent commodo cursus magna, vel scelerisque nisl
                  consectetur.
                </p>
              </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
              <img
                className="d-block"
                src={AdobeStock4}
                alt="Fourth slide"
              />

              <Carousel.Caption>
                <h3>4th slide label</h3>
                <p>
                  Praesent commodo cursus magna, vel scelerisque nisl
                  consectetur.
                </p>
              </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>


              <Carousel.Caption>
                <h3>5ht slide label</h3>
                <p>
                  Praesent commodo cursus magna, vel scelerisque nisl
                  consectetur.
                </p>
              </Carousel.Caption>
            </Carousel.Item>
          </Carousel> */}
        <Row>
          <Col xs={12}>
            <img className="d-block" src={AdobeStock3} alt="Fifth slide" />
          </Col>
          <Col>
            <h1>Dart Games</h1>
            <p>Welcome to Dartgames.</p>
            <Link to="/mickeymouse" className="btn btn-default text-white">
              <h3>Mickey Mouse</h3>
            </Link>
            <p>
              Curabitur nisl magna, eleifend id vehicula vitae, ornare vitae
              lacus. Quisque rutrum, libero nec dictum vestibulum, augue erat
              eleifend leo, at sodales velit velit vitae sapien. Donec ut
              euismod nisl. Proin varius ultricies tempus. Integer tempor
              vulputate dolor, quis finibus libero luctus maximus. Fusce blandit
              euismod laoreet. Morbi molestie condimentum pharetra. Nullam
              commodo augue lorem. In hac habitasse platea dictumst. Sed
              molestie arcu turpis, tempus faucibus diam sollicitudin sed. Proin
              at augue sed ipsum convallis lacinia a vitae augue. Morbi at
              malesuada lacus, et rhoncus quam.
            </p>
            <Link to="/game501" className="btn btn-default text-white">
              <h3>501</h3>
            </Link>
            <p>
              Rules for How to Play 501 Darts The game starts by either flipping
              a coin or closest to the bulls eye to determine who goes first.
              Going first does have an advantage in this game as the first one
              to go out will win the game without the opponent having a chance
              to rebuttal. Each team will throw 3 darts per round but you must
              score a double by hitting any number on the very outside ring or
              the inner bulls eye to start the game and to end the game. Your
              first double does count as a score but no other throws before you
              hit your first double will count. Most players typically have a
              strategy of aiming for triple 20s during the middle of the game
              instead of going for a bulls eye.
            </p>
          </Col>
          <div className="footer mt-5 border-0 border-top">©2021 Martin Moesby</div>
        </Row>
      </Container>
    </React.Fragment>
  );
};

export default DartGames;
