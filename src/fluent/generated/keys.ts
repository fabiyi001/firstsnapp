import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '104783a185fe47fc90ded11d2a838bd9'
                    }
                    'incident-manager-page': {
                        table: 'sys_ui_page'
                        id: '6468e00ef58f47919952e023223f1391'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '765df79fc074484fb137e8a86907f343'
                    }
                    'x_1900213_first/main': {
                        table: 'sys_ux_lib_asset'
                        id: '65450b27bad94af283fe6c420c680836'
                    }
                    'x_1900213_first/main.js.map': {
                        table: 'sys_ux_lib_asset'
                        id: '7de7da8850884f4c83b3b1833b76f521'
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '069a30a58be944a48056d82f72a72b56'
                        key: {
                            name: 'x_1900213_first_incident'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '077fa92b894d4707adba6e1e7e892ed3'
                        key: {
                            name: 'x_1900213_first_incident'
                            element: 'priority'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '163dbfad3cf34d4c9280173f9d9bb7e7'
                        key: {
                            name: 'x_1900213_first_incident'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1f6ec2ca86194b9d8dfd537e6e44be1e'
                        key: {
                            name: 'x_1900213_first_incident'
                            element: 'status'
                            value: 'resolved'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2298b068447748a39562169b644eb04f'
                        key: {
                            name: 'x_1900213_first_incident'
                            element: 'status'
                            value: 'new'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '451de68ceb5d4a678c90c5e4fb79a543'
                        key: {
                            name: 'x_1900213_first_incident'
                            element: 'status'
                            value: 'closed'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '48fe25ab0e5042e7b5fb0cf02432fd82'
                        key: {
                            name: 'x_1900213_first_incident'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '66d7ce45a6b144999fa9116ae5bdc31f'
                        key: {
                            name: 'x_1900213_first_incident'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '68641c05517c4917979fa28ed1eb3afa'
                        key: {
                            name: 'x_1900213_first_incident'
                            element: 'priority'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '773a6782766b4a6790622465b9af96df'
                        key: {
                            category: 'x_1900213_first_incident'
                            prefix: 'INC'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7da6c61c5bd040e1ace72c0be386f22a'
                        key: {
                            name: 'x_1900213_first_incident'
                            element: 'status'
                            value: 'on_hold'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7db5f5ae193646a8be3a84f424a75828'
                        key: {
                            name: 'x_1900213_first_incident'
                            element: 'short_description'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '80e9bf7eec184f88b05d335e6e9b58c7'
                        key: {
                            name: 'x_1900213_first_incident'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '829ec2ccbd9743a8bf0eae6c63f14266'
                        key: {
                            name: 'x_1900213_first_incident'
                            element: 'opened_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '901849b587d54446b014a434d4fd11e2'
                        key: {
                            name: 'x_1900213_first_incident'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '91d275455b1a46bebb5a8f9529349980'
                        key: {
                            name: 'x_1900213_first_incident'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '992af8bb7a2841aab33d76be25f4f01a'
                        key: {
                            name: 'x_1900213_first_incident'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9fd410e7bb03448ca2158fe7b0763d71'
                        key: {
                            name: 'x_1900213_first_incident'
                            element: 'resolved_at'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a6c17ca0635348a0aceda23d4a8d5436'
                        key: {
                            name: 'x_1900213_first_incident'
                            element: 'priority'
                            value: '3'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'ae5056d8af1542e5b1a7ee8e9c32819f'
                        key: {
                            name: 'x_1900213_first_incident'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'afba053dffde4c798c01501fb65f113b'
                        key: {
                            name: 'x_1900213_first_incident'
                            element: 'priority'
                            value: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b79478f16e5d40e4acb048bdacebe762'
                        key: {
                            name: 'x_1900213_first_incident'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c06efad4ef344feb905baba78d8b5c5d'
                        key: {
                            name: 'x_1900213_first_incident'
                            element: 'priority'
                            value: '4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd15d5e2e3e22436abd5893d85a11e948'
                        key: {
                            name: 'x_1900213_first_incident'
                            element: 'priority'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd22a3ab5673e4f9b9e42ec3691a1490f'
                        key: {
                            name: 'x_1900213_first_incident'
                            element: 'status'
                            value: 'in_progress'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd27b5e4ed2d04222922b1ec0e8029881'
                        key: {
                            name: 'x_1900213_first_incident'
                            element: 'opened_at'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd4a0f3018e514d36b27c3af4a445d990'
                        key: {
                            name: 'x_1900213_first_incident'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f0986b3bb1a54e16b73b2673d61dbb2e'
                        key: {
                            name: 'x_1900213_first_incident'
                            element: 'resolved_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fa313d9f9fff4839b49b2fc94969c5c4'
                        key: {
                            name: 'x_1900213_first_incident'
                            element: 'priority'
                            value: '2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fabe0750c988442eaf10565b58fbbf1f'
                        key: {
                            name: 'x_1900213_first_incident'
                            element: 'short_description'
                            language: 'en'
                        }
                    },
                ]
            }
        }
    }
}
