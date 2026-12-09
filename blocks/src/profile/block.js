import ShowExtraFields from "components/extra-fields/extra-fields";
import dummy_data from "components/dummy-data/dummy-data";

const { __ } = wp.i18n;

const {
  registerBlockType,
} = wp.blocks;

const {
  PanelBody,
  SelectControl,
  TextControl,
  TextareaControl,
  CheckboxControl,
} = wp.components;

const {
  InspectorControls,
  useBlockProps,
} = wp.blockEditor;

export default registerBlockType(
    'pmpro-member-directory/profile',
    {
        title: __( 'Member Profile', 'pmpro-member-directory' ),
        description: __( 'Display a profile for a Member.', 'pmpro-member-directory' ),
        category: 'pmpro',
         icon: {
            background: '#2997c8',
            foreground: '#ffffff',
            src: 'admin-users',
         },        
        keywords: [
            __( 'Membership', 'jsforwpblocks' ),
            __( 'User', 'jsforwpblocks' ),
            __( 'Member Profile', 'jsforwpblocks' ),
        ],
        attributes: {
          avatar_size: {
            type: 'string',
            default: '128'
          },
          fields: {
            type: 'string',
            default: ''
          },
          show_avatar: {
            type: 'boolean',
            default: true
          },
          show_bio: {
            type: 'boolean',
            default: true
          },
          show_email: {
            type: 'boolean',
            default: true
          },
          show_name: {
            type: 'boolean',
            default: true
          },  
          show_level: {
            type: 'boolean',
            default: true
          },
          show_search: {
            type: 'boolean',
            default: true
          },
          show_startdate: {
            type: 'boolean',
            default: true
          },
          user_id: {
            type: 'string',
            default: ''
          },
          show_billing: {
            type: 'boolean',
            default: false
          },
          show_phone: {
            type: 'boolean',
            default: false
          },
		   show_map: {
			type: 'boolean',
			default: true
		  },
		  map_zoom: {
			type: 'string',
			default: '8'
		  },
		  map_height: {
			type: 'string',
			default: '400'
		  },
		  map_width: {
			type: 'string',
			default: '100'
		  },
		  map_max_zoom: {
			type: 'string',
			default: ''
		  },
		  map_infowindow_width: {
			type: 'string',
			default: '300'
		  }
        },
        edit: props => {
          const { attributes:  { avatar_size, fields, show_avatar, show_bio, show_billing, show_email, show_name, show_level, show_phone, show_search, show_startdate, show_map, map_zoom, map_height, map_width, map_max_zoom, map_infowindow_width, user_id },
          isSelected, setAttributes } = props;
          const blockProps = useBlockProps( { style: { fontFamily: 'arial', fontSize: '14px' } } );

          return [
            isSelected && <InspectorControls key="controls">
              <PanelBody
                title={ __( 'Display Settings', 'pmpro-member-directory' ) }
              >


                <CheckboxControl
                  __nextHasNoMarginBottom 
                  label='Show Search'
                  checked={ show_search }
                  onChange={ show_search => { setAttributes( { show_search } ) } }
                />

                <CheckboxControl
                  __nextHasNoMarginBottom 
                  label="Show Avatar"
                  checked={ show_avatar }
                  onChange={ show_avatar => { setAttributes( { show_avatar } ) } }
                />
             
                <TextControl
                  __next40pxDefaultSize
                  __nextHasNoMarginBottom 
                  label="Avatar Size"
                  value={ avatar_size }
                  className={ !show_avatar ? "hidden" : "" }
                  onChange={ avatar_size => { setAttributes( { avatar_size } ) } }
                />

                <CheckboxControl
                  __nextHasNoMarginBottom 
                  label='Show Bio'
                  checked={ show_bio }
                  onChange={ show_bio => { setAttributes( { show_bio } ) } }
                />

                <CheckboxControl
                  __nextHasNoMarginBottom 
                  label='Show Level'
                  checked={ show_level }
                  onChange={ show_level => { setAttributes( { show_level } ) } }
                />

                <CheckboxControl
                  __nextHasNoMarginBottom 
                  label='Show Email Address'
                  checked={ show_email }
                  onChange={ show_email => { setAttributes( { show_email } ) } }
                />

                <CheckboxControl
                  __nextHasNoMarginBottom 
                  label='Show Name'
                  checked={ show_name }
                  onChange={ show_name => { setAttributes( { show_name } ) } }
                />

                <CheckboxControl
                  __nextHasNoMarginBottom 
                  label='Show Start Date'
                  checked={ show_startdate }
                  onChange={ show_startdate => { setAttributes( { show_startdate } ) } }
                />

                <CheckboxControl
                  __nextHasNoMarginBottom 
                  label='Show Billing (deprecated)'
                  checked={ show_billing }
                  onChange={ show_billing => { setAttributes( { show_billing } ) } }
                />

                <CheckboxControl
                  __nextHasNoMarginBottom 
                  label='Show Phone (deprecated)'
                  checked={ show_phone }
                  onChange={ show_phone => { setAttributes( { show_phone } ) } }
                />

                <TextControl
                  __next40pxDefaultSize
                  __nextHasNoMarginBottom 
                  label="User ID"
                  value={ user_id }
                  onChange={ user_id => { setAttributes( { user_id } ) } }
                  help={ __( 'Set this to a user ID to show a profile of a specific user. Leave blank for current user.', 'pmpro-member-directory' ) }
                />

              </PanelBody>

			   <PanelBody title={ __( 'Map Options', 'pmpro-member-directory' ) } >
				<CheckboxControl
				  __nextHasNoMarginBottom
				  label={ __( 'Show Map', 'pmpro-member-directory' ) }
				  checked={ show_map }
				  onChange={ show_map => { setAttributes( { show_map } ) } }
				/>

                <TextControl
                  __next40pxDefaultSize
                  __nextHasNoMarginBottom 
                  label={ __( 'Map Zoom', 'pmpro-member-directory' ) }
                  value={ map_zoom }
                  className={ !show_map ? "hidden" : "" }
                  onChange={ map_zoom => { setAttributes( { map_zoom } ) } }
                />

                <TextControl
                  __next40pxDefaultSize
                  __nextHasNoMarginBottom 
                  label={ __( 'Map Height', 'pmpro-member-directory' ) }
                  value={ map_height }
                  className={ !show_map ? "hidden" : "" }
                  onChange={ map_height => { setAttributes( { map_height } ) } }
                />

                <TextControl
                  __next40pxDefaultSize
                  __nextHasNoMarginBottom 
                  label={ __( 'Map Width', 'pmpro-member-directory' ) }
                  value={ map_width }
                  className={ !show_map ? "hidden" : "" }
                  onChange={ map_width => { setAttributes( { map_width } ) } }
                />

                <TextControl
                  __next40pxDefaultSize
                  __nextHasNoMarginBottom 
                  label={ __( 'Max Zoom Level', 'pmpro-member-directory' ) }
                  value={ map_max_zoom }
                  className={ !show_map ? "hidden" : "" }
                  onChange={ map_max_zoom => { setAttributes( { map_max_zoom } ) } }
                />

                <TextControl
                  __next40pxDefaultSize
                  __nextHasNoMarginBottom 
                  label={ __( 'Infowindow Width', 'pmpro-member-directory' ) }
                  value={ map_infowindow_width }
                  className={ !show_map ? "hidden" : "" }
                  onChange={ map_infowindow_width => { setAttributes( { map_infowindow_width } ) } }
                />
			  </PanelBody>

              <PanelBody
                title={ __('Extra Fields', 'pmpro-member-directory' ) }
              >
                <TextareaControl
                  __nextHasNoMarginBottom 
                  label="Fields"
                  value={ fields }
                  onChange={ fields => { setAttributes( { fields } ) } }
                  help= { __( 'Accepts a list of label names and metakeys per line. (i.e. Label,meta_key)', 'pmpro-member-directory' ) }
                />
              </PanelBody>
              </InspectorControls>,
              <div key="preview" { ...blockProps }>
				<div className={ !show_map ? "hidden" : "" }>
                  <img src={ require('../components/icons/google-maps-placeholder.png') } alt="Map Placeholder" />
                </div>
				
                <span style={{fontSize: '30px', fontWeight: 'bold'}}>{ __( 'Membership Profile', 'pmpro-member-directory' ) }</span><div className={ show_search ? '' : 'pmpro-member-directory-hide' } id="pmpro-member-profile-search" style={{ display: 'inline-block', float: 'right'}}>Search Members</div>
                <br/>

                <div className={ show_avatar ? 'pmpro-member-directory-icon' : 'pmpro-member-directory-hide' } style={{ width: avatar_size + 'px', height: avatar_size + 'px', display: 'inline-block', float: 'right'}}>{dummy_data[0].icon}</div> 

                <div className={ show_name ? 'pmpro-member-profile-wrapper' : 'hidden'}>
                  <span style={{fontSize: '1.2rem', fontWeight: 'bold'}}>{ __( 'August Dibble', 'pmpro-member-directory' )}</span><br/>
                </div>

                <div className={ show_bio ? 'pmpro-member-profile-wrapper' : 'hidden'}>
                  <span className='pmpro-member-profile-subheading'>{ __( 'Biographical Info', 'pmpro-member-directory' ) }</span><br/>
                  <span className='pmpro-member-profile-content'>Some biographical information</span>
                </div>
                                            
                <div className={ show_email ? 'pmpro-member-profile-wrapper' : 'hidden'}>
                  <span className='pmpro-member-profile-subheading'>{ __( 'Email Address', 'pmpro-member-directory' ) }</span><br/>
                  <span className='pmpro-member-profile-content'>{ __( 'August.Dibble@mail.com', 'pmpro-member-directory' ) }</span>
                </div>

                <div className={ show_level ? 'pmpro-member-profile-wrapper' : 'hidden'}>
                  <span className='pmpro-member-profile-subheading'>{ __('Level', 'pmpro-member-directory' ) }</span><br/>
                  <span className='pmpro-member-profile-content'>{ __( 'Free', 'pmpro-member-directory' )}</span>
                </div>

                <div className={ show_startdate ? 'pmpro-member-profile-wrapper' : 'hidden'}>
                  <span className='pmpro-member-profile-subheading'>{ __( 'Start Date', 'pmpro-member-directory' ) }</span><br/>
                  <span className='pmpro-member-profile-content'>{ __( 'Jan 21, 2019', 'pmpro-member-directory' )}</span>
                </div>

                <div className={ show_billing ? 'pmpro-member-profile-wrapper' : 'hidden'}>
                  <span className='pmpro-member-profile-subheading'>{ __( 'Address', 'pmpro-member-directory' ) }</span><br/>
                  <span className='pmpro-member-profile-content'>
                    Di Loreto Park<br/>
                    Witchita<br/>
                    Kansas, 67210<br/>
                    US
                  </span>
                </div>

                <div className={ show_phone ? 'pmpro-member-profile-wrapper' : 'hidden'}>
                  <span className='pmpro-member-profile-subheading'>{ __( 'Phone Number', 'pmpro-member-directory' ) }</span><br/>
                  <span className='pmpro-member-profile-content'>(130) 024-XXX</span>
                </div>

                <ShowExtraFields
                  fields={fields}
                  type="profile"
                />
                
                { isSelected && <em><small style={{color: 'red'}}> {__( 'Example data for reference purposes only. Any resemblance to actual persons, living or dead is purely coincidental.', 'pmpro-member-directory' ) }</small></em> }
            </div>
          ];
        },
        save: props => {
          return null;
        },
    },
);
