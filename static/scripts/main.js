'use strict';

import React from "react";

let rootContainer = document.querySelector('#root');

const header = React.createElement('h1', {
    className: 'header'
}, 'Hello React!');

ReactDOM.render(header, rootContainer);

ReactDOM.render(
    React.createElement('div', null),
    rootContainer
)

ReactDOM.render(
    React.createElement('header', {
        className: 'header'
        }, null,
        React.createElement('img', {
            src: './images/logo.png',
            alt: 'logo',
            title: 'kovbasa',
            width: '60px',
        }),
        React.createElement('h1', {}, "Kovbasa")
        )
    , rootContainer
);