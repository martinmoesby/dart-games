import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
// import AdobeStock4 from '../images/AdobeStock_74500319.jpeg';
// import AdobeStock5 from '../images/AdobeStock_81005666.jpeg';
// import AdobeStock1 from '../images/AdobeStock_19711212.jpeg';
// import AdobeStock2 from '../images/AdobeStock_263449908.jpeg'
import AdobeStock3 from '../images/AdobeStock_453518764.jpeg';

const DartGames = () => {

  return (
    <React.Fragment>
       <Container className="text-white" >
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
            <img
                className="d-block"
                src={AdobeStock3}
                alt="Fifth slide"
              />
              </Col>
          <Col>
            <h1>Dart Games</h1>
            <p>Welcome to Dartgames.</p>
            <Link to="/mickeymouse" className="btn btn-default text-white"><h3>Mickey Mouse</h3></Link>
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
            <Link to="/game501" className="btn btn-default text-white"><h3>501</h3></Link>
            <p>
              Aenean metus risus, tincidunt non lacus vel, tincidunt aliquet
              quam. Pellentesque accumsan aliquam sagittis. Pellentesque
              habitant morbi tristique senectus et netus et malesuada fames ac
              turpis egestas. In eu sem tristique, porta nisl sit amet, dapibus
              nulla. Sed quis augue ullamcorper, ultrices orci id, consequat
              quam. Mauris congue erat sit amet urna commodo, in consequat orci
              commodo. Pellentesque ac semper massa. Pellentesque rhoncus elit
              id dolor vehicula ornare. Vestibulum venenatis est nulla, ut
              convallis augue convallis quis. Sed fermentum sem eget viverra
              convallis. Vivamus vel massa rutrum, molestie purus et,
              sollicitudin justo. Integer congue tortor in quam ullamcorper
              scelerisque. Duis blandit, felis id volutpat varius, dolor leo
              pellentesque eros, vel euismod enim lorem eu augue. Quisque in
              hendrerit mi.
            </p>
          </Col>
          <div className="footer">©2021 Martin Moesby</div>
        </Row>
      </Container>
    </React.Fragment>
  );
};

export default DartGames;
