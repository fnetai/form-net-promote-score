# @flownet/form-net-promote-score

The @flownet/form-net-promote-score project is a **React-based application** designed to create an interactive scoring system interface. The primary focus of this application is to enhance user interaction by providing a slider which the end-user can manipulate to reflect their scoring preference.

## Description of Functionality

The application uses several key components from the Material UI library, including Slider, Typography, and Box components, along with a custom Layout component, to create an interactive user interface.

The main element in this project is a **slider**. The slider has a default value of 50 (midway) and steps of 10 (though these can be overwritten through the properties passed into the component). The slider is marked along the way, interprets different values as percentages, and has an active label display to give instant feedback and improve the user's interaction.

Besides, the application presents **text descriptions** at both ends of the slider to give context to the extremities of the user’s scoring selection. This is implemented through the elements "Not likely at all" and "Extremely likely", which serve as visual references for the end-user when they wish to score an item.

The slider and texts are encapsulated in the Layout container provided by the `@flownet/react-layout-asya` package, giving a well-structured look to the scoring system.

In terms of its overall purpose, the main functionality of this React component is to provide a scoring system, which could be used to **gauge user sentiment** or **gather user feedback** in a visually engaging manner with real-time adjustments and feedback.