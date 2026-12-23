import React from 'react'
import { create } from 'react-test-renderer'
import SocialInputs from '../social-inputs'

describe('Social-Inputs Component', () => {
  const props = {
    inputs: {
      instagram: 'https://www.instagram.com/hitesh.ofc/',
      github: 'https://github.com/ershseth225-blip',
      twitter: '',
      facebook: '',
      website: '',
      phone: '',
    },
    change: jest.fn(),
  };


  it('should match snapshot', () => {
    const tree = create(<SocialInputs {...props} />).toJSON()
    expect(tree).toMatchSnapshot()
  })
})
