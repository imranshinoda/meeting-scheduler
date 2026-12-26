/*
--------------------------------------------------------

Material UI Theme

This file defines the application's
global theme.

Instead of hardcoding colors/fonts
on every page, we configure them once.

--------------------------------------------------------
*/

import { createTheme } from "@mui/material/styles";

const theme = createTheme({

    palette: {

        primary: {

            main: "#1B5E20"

        },

        secondary: {

            main: "#2E7D32"

        },

        success: {

            main: "#2E7D32"

        },

        error: {

            main: "#D32F2F"

        },

        warning: {

            main: "#ED6C02"

        },

        background: {

            default: "#EEF6F0",

            paper: "#FFFFFF"

        }

    },

    typography: {

        fontFamily: [

            "Segoe UI",

            "Roboto",

            "Helvetica",

            "Arial",

            "sans-serif"

        ].join(","),

        h4: {

            fontWeight: 600

        },

        h5: {

            fontWeight: 600

        },

        button: {

            textTransform: "none",

            fontWeight: 600

        }

    },

    shape: {

        borderRadius: 8

    },

    components: {

        MuiButton: {

            styleOverrides: {

                root: {

                    borderRadius: 8,

                    minHeight: 42

                }

            }

        },

        MuiCard: {

            styleOverrides: {

                root: {

                    borderRadius: 12,

                    boxShadow:
                        "0px 2px 12px rgba(0,0,0,0.12)"

                }

            }

        },

        MuiTextField: {

            defaultProps: {

                fullWidth: true,

                size: "medium"

            }

        }

    }

});

export default theme;