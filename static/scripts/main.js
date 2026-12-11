'use strict'

import React from "react";
import {createRoot} from "react-dom/client";

//корневой каталог
const rootContainer = document.querySelector('#root');
const root = createRoot(rootContainer);


const NavbarListContent = [
    {tag: 'a', className: 'dropdown-item', hrefUrl: '/', title: 'Action'},
    {tag: 'a', className: 'dropdown-item', hrefUrl: '/', title: 'Another action'},
    {tag: 'hr', className: 'dropdown-divider'},
    {tag: 'a', className: 'dropdown-item', hrefUrl: '/', title: 'Losyara'}
]

const NavbarItems = [
    {parTeg: 'li', parClassName: 'nav-item', teg: 'a', className: 'nav-link active', "aria-current": 'page', hrefUrl: '/', title: 'Home'},
    {parTeg: 'li', parClassName: 'nav-item', teg: 'a', className: 'nav-link', hrefUrl: '/', title: 'Link'}
]

const FormElements = [
    {tag: 'input', props: {className: 'form-control me-2', type: 'search', placeholder: 'Search', 'aria-label': 'Search'}},
    {tag: 'button', props: {className: 'btn btn-outline-success', type: 'submit'},text: 'Search'}
]

class Navbar extends React.Component {
    render() {
        return React.createElement(
            'nav',{
                className: "navbar navbar-expand-lg bg-body-tertiary",
            }, React.createElement(
                'div',
                { className: 'container-fluid' },
                this.props.children
            )
        )
    }
}

class Logo extends React.Component {
    render() {
        return React.createElement(
            "a", {
                className: 'navbar-brand',
                href: this.props.hrefUrl
            },
            React.createElement(
                'img',
                {
                    src: this.props.src,
                    alt: this.props.alt,
                    width: this.props.width,
                    height: this.props.height,
                    title: this.props.title
                }
            )
        )
    }
}

class NavbarToggler extends React.Component {
    render() {
        return React.createElement(
            "button", {
                className: 'navbar-toggler',
                type: 'button',
                "data-bs-toggle": this.props.dataBsToggle,
                "data-bs-target": this.props.dataBsTarget,
                "aria-controls": this.props.ariaControls,
                "aria-expanded": this.props.ariaExtendet,
                "aria-label": this.props.ariaLabel,
            }, React.createElement(
                'span',{
                    className: 'navbar-toggler-icon'
                })
        )
    }
}

class Dropdown extends React.Component {
    render() {
        return React.createElement(
            'li', {
                className: 'nav-item dropdown',
            }, React.createElement(
                'a', {
                    className: 'nav-link dropdown-toggle',
                    href: this.props.hrefUrl,
                    role: 'button',
                    "data-bs-toggle": this.props.dataBsToggle,
                    "aria-expanded": this.props.ariaExpanded
                }, 'Dropdown'), React.createElement(
                    'ul', {className: 'dropdown-menu'},
                    NavbarListContent.map((item, index) => {
                        const linkProps = {
                            className: item.className,
                        }
                        
                        if (item.tag === 'a'){
                            linkProps.hrefUrl = item.hrefUrl;
                        }
                        return React.createElement(
                            'li',
                            {key: index},
                            React.createElement(
                                item.tag,
                                linkProps,
                                item.title || null))})
                )
        )
    }
}

class NavbarLinks extends React.Component {
    render() {
        return React.createElement(
            'ul', {
                className: "navbar-nav me-auto mb-2 mb-lg-0"
            }, NavbarItems.map((item, index) => {
                const linkProps = {
                    className: item.className,
                    href: item.hrefUrl,
                };
                
                if (item['aria-current']){
                    linkProps['aria-current'] = item['aria-current'];
                }
                return React.createElement(
                    item.parTeg,{
                        key: index,
                        className: item.parClassName
                    },React.createElement(item.teg, linkProps, item.title))}),
            this.props.children
        )
    }
}

class Form extends React.Component {
    render() {
        return React.createElement(
            'form',{
                className: 'd-flex',
                role: this.props.role
            },FormElements.map((item, index) =>
                React.createElement(
                    item.tag,
                    { key: index, ...item.props },
                    item.text || null
                )
            )
        )
    }
}


class App extends React.Component {
    render() {
        return React.createElement(
            Navbar, {}, React.createElement(
                Logo, {
                    hrefUrl: '/',
                    hrefText:'Ковбаса INC',
                    src: '/static/img/spidar.ico',
                    alt: 'Ковбаса INC',
                    title: 'Ковбаса INC',
                    width: '60px',
                    height: '60px'

                }
            ), React.createElement(NavbarToggler, {
                "data-bs-toggle": "collapse",
                "data-bs-target": "#navbarSupportedContent",
                "aria-controls": "navbarSupportedContent",
                "aria-expanded": "false",
                "aria-label": "Toggle navigation"
            }), React.createElement(
                'div', {
                    className: "collapse navbar-collapse",
                    id: "navbarSupportedContent"
                }, React.createElement(NavbarLinks, {}, 
                    React.createElement(Dropdown, {
                        hrefUrl: '/',
                        dataBsToggle: 'dropdown',
                        ariaExpanded: 'false'
                    })), React.createElement(Form, {
                        role: 'search'
                })
            )
        )
    }
}

//рендер

root.render(React.createElement(App));