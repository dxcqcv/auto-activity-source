import React from "react";
import renderer from "react-test-renderer";
import { Demo } from "../app/src/js/components/Demo/App";
import { shallow, mount, render } from "enzyme";

describe("<Demo />", () => {
  it("snapshots render", () => {
  	const loadDemoStatus = jest.fn();
    const component = renderer.create(<Demo loadDemoStatus={loadDemoStatus} />);
    let tree = component.toJSON();
    expect(tree).toMatchSnapshot();
  });
});
