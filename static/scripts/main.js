'use strict';

import React from "react";

let rootContainer = document.querySelector('#root');

class Logo extends React.Component {
    render() {
        return React.CreateElement(
            'a',{
               className: 'navbar-brand',
               href: this.props.hrefUrl 
            }, this.props.hrefText,
            React.createElement(
                'img',
                {
                    src: this.props.src,
                    alt:this.props.alt,
                    width:this.props.width,
                    height:this.props.height,
                    title:this.props.title
                }
            )
        )
    }
}

ReactDOM.render(
    React.createElement(Logo, {
        hreUrl: '/',
        hrefText: 'Kovbasa',
        src: 'static/images/spidar.ico',
        alt: 'Kovbasa',
        title: 'Kovbasa',
        width: '60px',
        height: '60px',
    }), rootContainer
)