import React, { Component } from "react";
import { connect } from "react-redux";
import CSSModules from "react-css-modules";
import loadDemoStatus from "../../actions/demoData";
// import Axios from "../../helpers/SetAxios";
import LoadPics from "../LoadPics";
// import Mermaid from "../Mermaid";
import styles from "./demo.styl";
// import sourceUrl from "../../helpers/SourceUrl";
import GraysSource from "../../helpers/GraysSource";
import checkEmpty from "../../helpers/CheckEmpty";
import ConvertPicPath from "../../helpers/ConvertPicPath";
import { Helmet } from "react-helmet";
import { withRouter } from "react-router-dom";

export class Demo extends Component {
  constructor(props) {
    super(props);
    this.state = {
      source: {},
      counter: 0
    };
    this.handleClick = this.handleClick.bind(this);
  }
  async componentDidMount() {
    this.props.loadDemoStatus();

    // const { data: mainSource } = await Axios.get(sourceUrl);
    const { data: mainSource } = await GraysSource();
    this.setState({ source: mainSource });
  }
  handleClick() {
    this.setState({
      counter: this.state.counter + 1
    });
  }
  render() {
    if (this.props.status === "") return null;
    // 		const graph = `
    // graph TD;
    // 		A-->B;
    // 		A-->C;
    // 		B-->D;
    // 		C-->D;
    // `

    const { source, counter } = this.state;
    const sourceVal = Object.values(source);
    if (sourceVal.length < 1 || sourceVal.some(checkEmpty)) return null;
    let { topPathList, popupEnd, pageBgColor, pureOTPTitle } = source;
    return (
      <div>
        <Helmet bodyAttributes={{ style: `background-color : ${pageBgColor}` }}>
          <title>{pureOTPTitle}</title>
        </Helmet>
        <h1>Happy to develop with React suit</h1>
        <div className="testSVG">SVG Feature </div>
        <br></br>
        <div className="testVW">Vw unit Feature, just use px in css</div>
        <br></br>
        <div className="testAspectRatio">Aspect Ratio feature</div>
        <br></br>
        <img src={ConvertPicPath(popupEnd)} alt="end" />
        {topPathList.map((path, i) => (
          <LoadPics path={path} key={i} />
        ))}
        {/* <Mermaid id="graph1" content={graph} /> */}
        <h1 styleName="title">My status is:{this.props.status}</h1>
        <hr />
        <p>Current counter is: {counter}</p>
        <button onClick={this.handleClick}>Add counter</button>
      </div>
    );
  }
}
const mapStateToProps = state => ({
  status: state.demoData.status
});
const mapDispatchToProps = dispatch => ({
  loadDemoStatus: () => dispatch(loadDemoStatus())
});
const DemoCSS = CSSModules(Demo, styles, { allowMultiple: true });
const DemoRouter = withRouter(DemoCSS);
export default connect(
  mapStateToProps,
  mapDispatchToProps
)(DemoRouter);
