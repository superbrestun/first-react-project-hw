'use strict';

import React from "react";

let rootContainer = document.querySelector('#root');

//props - константы которые внешне передаються в компонент

class Header extends React.Component {
    render() {
        return React.createElement("h1", {
            className: "header"
        }, 'my name is' + this.props.name);
    }
}

//пропсы передаються в компонент на этапе создания

ReactDOM.render(
    React.createElement(Header, {
        name: "Alex"
    }), rootContainer
)