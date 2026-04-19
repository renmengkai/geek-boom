import React, { useState, useEffect } from 'react'
import Taro from '@tarojs/taro'
import { CoverView, CoverImage } from '@tarojs/components'
import './index.scss'

const tabs = [
  { pagePath: '/pages/home/index', text: '首页', icon: '🏠' },
  { pagePath: '/pages/episodes/index', text: '节目', icon: '🎧' },
  { pagePath: '/pages/about/index', text: '关于', icon: 'ℹ️' }
]

export default function CustomTabBar() {
  const [current, setCurrent] = useState('/pages/home/index')

  useEffect(() => {
    const pages = Taro.getCurrentPages()
    if (pages.length > 0) {
      const route = pages[pages.length - 1].route
      setCurrent('/' + route)
    }
  }, [])

  const switchTab = (path) => {
    Taro.switchTab({ url: path })
    setCurrent(path)
  }

  return (
    <CoverView className='tab-bar'>
      {tabs.map((item) => (
        <CoverView
          key={item.pagePath}
          className={`tab-bar-item ${current === item.pagePath ? 'active' : ''}`}
          onClick={() => switchTab(item.pagePath)}
        >
          <CoverView className='tab-icon'>{item.icon}</CoverView>
          <CoverView className='tab-text'>{item.text}</CoverView>
        </CoverView>
      ))}
    </CoverView>
  )
}
