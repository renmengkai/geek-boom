import React, { useState } from 'react'
import Taro from '@tarojs/taro'
import { View, Text, Image } from '@tarojs/components'
import './index.scss'

const episodes = [
  { id: 1, title: '山巅之上的寂静', season: '第 4 季', episode: '第 12 集', desc: '探索当我们独自置身于落基山脉的旷野中时，能听到些什么。', tags: ['自然', '旅行'], image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=500&fit=crop', duration: '42:00' },
  { id: 2, title: '晨间冲煮的仪式', season: '第 4 季', episode: '第 11 集', desc: '讨论为什么人类渴望仪式感，以及一杯简单的咖啡如何能安放一整天。', tags: ['生活', '哲学'], image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&h=500&fit=crop', duration: '58:00' },
  { id: 3, title: '纸张的分量', season: '第 4 季', episode: '第 10 集', desc: '在数字化世界中，为什么我们仍依恋实体图书馆和手写便签？', tags: ['文化', '阅读'], image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500&h=500&fit=crop', duration: '35:00' }
]

export default function Player() {
  const [isPlaying, setIsPlaying] = useState(true)
  const [progress] = useState(33)
  const [currentTime] = useState('14:32')

  const params = Taro.getCurrentInstance().router?.params || {}
  const episodeId = parseInt(params.id) || 1
  const episode = episodes.find(ep => ep.id === episodeId) || episodes[0]

  const goBack = () => {
    Taro.navigateBack()
  }

  const goToPage = (page) => {
    Taro.switchTab({ url: `/pages/${page}/index` })
  }

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
  }

  return (
    <View className='player-page'>
      {/* 顶部导航 */}
      <View className='player-header'>
        <Text className='back-btn' onClick={goBack}>⌄</Text>
        <Text className='header-title'>炉边漫谈</Text>
        <Text className='more-btn'>⋮</Text>
      </View>

      {/* 封面 */}
      <View className='cover-section'>
        <View className='cover-decoration' />
        <View className='cover-wrap'>
          <Image className='cover-image' src={episode.image} mode='aspectFill' />
        </View>
      </View>

      {/* 节目信息 */}
      <View className='info-section'>
        <Text className='episode-label'>{episode.season} • {episode.episode}</Text>
        <Text className='episode-title'>{episode.title}</Text>
        <Text className='episode-desc'>{episode.desc}</Text>
        <View className='tags-section'>
          {episode.tags.map(tag => (
            <View key={tag} className='tag'>
              <Text>{tag}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* 播放器控制 */}
      <View className='player-controls'>
        {/* 进度条 */}
        <View className='progress-section'>
          <View className='progress-bar'>
            <View className='progress-fill' style={{ width: `${progress}%` }} />
          </View>
          <View className='time-display'>
            <Text>{currentTime}</Text>
            <Text>{episode.duration}</Text>
          </View>
        </View>

        {/* 控制按钮 */}
        <View className='control-buttons'>
          <Text className='control-btn-small' onClick={togglePlay}>↺ 10</Text>
          <Text className='control-btn' onClick={togglePlay}>⏮</Text>
          <View className='play-button' onClick={togglePlay}>
            <Text>{isPlaying ? '⏸' : '▶'}</Text>
          </View>
          <Text className='control-btn' onClick={togglePlay}>⏭</Text>
          <Text className='control-btn-small' onClick={togglePlay}>30 ↻</Text>
        </View>
      </View>

      {/* 底部导航 */}
      <View className='player-tab-bar'>
        <View className='player-tab-item' onClick={() => goToPage('home')}>
          <Text className='player-tab-icon'>🏠</Text>
          <Text className='player-tab-text'>首页</Text>
        </View>
        <View className='player-tab-item active' onClick={() => goToPage('episodes')}>
          <Text className='player-tab-icon'>🎧</Text>
          <Text className='player-tab-text'>节目</Text>
        </View>
        <View className='player-tab-item' onClick={() => goToPage('about')}>
          <Text className='player-tab-icon'>ℹ️</Text>
          <Text className='player-tab-text'>关于</Text>
        </View>
      </View>

      {/* 底部安全区域 */}
      <View className='safe-area-bottom' />
    </View>
  )
}
