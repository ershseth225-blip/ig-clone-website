import React from 'react'
import { create } from 'react-test-renderer'
import ModalItemInfo from '../modal-item-info'

describe('ModalItemInfo Component', () => {
  it('should match snapshot', () => {
    const tree = create(
      <ModalItemInfo
        info={{
          username: 'hitesh',
          firstname: 'Hitesh Sai',
          surname: 'Koul',
        }}
      />
    ).toJSON()
    expect(tree).toMatchSnapshot()
  })
})
