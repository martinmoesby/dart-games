import React from "react";
import { Col, Container, Row, Tab, Tabs } from "react-bootstrap";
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
          </Col>
        </Row>
        <Row>
          <Tabs
            defaultActiveKey="mickeymouse"
            id="uncontrolled-tab-example"
            className="mb-3"
          >
            <Tab eventKey="mickeymouse" title="Mickey Mouse" tabClassName="text-white bg-transparent">
              <Link to="/mickeymouse" className="btn btn-link text-white">
                <h3>Mickey Mouse</h3>
              </Link>
              <p>
                In Mickey Mouse dart, you must close out the numbers from twelve
                to twenty, as well as, any three doubles, triples, and the
                bullseye. To close out a number means to hit it three times. The
                hits do not need to be in the same round. Each player will take
                turns throwing their three darts in an attempt to close out all
                the numbers. Any dart that lands in a double or triple of an
                open number may be used to close out that number or used towards
                closing doubles and triples. If a double or triple is used to
                help close out a number, it is worth two or three points
                respectively. Play continues until one of the players closes out
                all of their numbers
              </p>
            </Tab>
            <Tab eventKey="501" title="501" tabClassName="text-white bg-transparent">
              <Link to="/game501" className="btn btn-link text-white">
                <h3>501</h3>
              </Link>
              <p>
                To play 501 darts the rules are simple, both players or teams
                start with a score of 501 points. Each player then takes
                alternating turns at throwing their darts at the dartboard. The
                points scored are removed from the total, and then the opposing
                player/team does the same. The first to reach zero wins the
                game. To complete the game you must double-out. This adds a bit
                more skill to the game as well as strategy when it comes to
                planning a finish. Usually, a coin is tossed to determine the
                starting order. Alternatively, you can each throw a dart at the
                board and whoever has the closest dart to the bullseye starts
                first.
              </p>
              <p>
                To win the game, you have to double-out. When doubling-in, you
                are free to hit any double target on the board to get things
                started. When doubling out, you need to hit a double that will
                land you precisely on zero points to win the game. It is
                essential that you do not hit more points than what you have
                remaining, this will result in a bust, and your turn will be
                over. The center bull is the highest target you can double-out
                on, being worth 50 points. After that would be the double 20
                with is worth 40 points.
              </p>
            </Tab>
            <Tab eventKey="Halfing" title="Skovhugger" tabClassName="text-white bg-transparent">
              <Link to="/bermuda" className="btn btn-link text-white">
                <h3>Skovhugger / Halfing</h3>
              </Link>
              <p>
                This game is for 2 or more players. To play the game, each player must in succession hit the fields 15, 16, any double, 17, any tripple, 18, 19, then score 41 with exactly 3 darts, then the fields 20 anf finally bull.
                Scoring only counts for darts in the current field. If a field/value is not hit, the player halfs the score accumulated.
                If Halfing happens 3 times in a row, the player is out oig the game.
                The winner is the player, that has accumulated the highest score.
              </p>
            </Tab>
          </Tabs>
        </Row>
      </Container>
    </React.Fragment>
  );
};

export default DartGames;
