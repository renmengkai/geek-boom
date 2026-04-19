import React from 'react'
import Taro from '@tarojs/taro'
import { View, Text, Image, Button, ScrollView } from '@tarojs/components'
import './index.scss'

const categories = ['最新', '哲学', '自然', '访谈', '档案']

const recentEpisodes = [
  {
    id: 1,
    title: '山巅之上的寂静',
    date: '2023年10月12日',
    duration: '42 分钟',
    desc: '探索当我们独自置身于落基山脉的旷野中时，能听到些什么。',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop'
  },
  {
    id: 2,
    title: '晨间冲煮的仪式',
    date: '2023年10月05日',
    duration: '58 分钟',
    desc: '讨论为什么人类渴望仪式感，以及一杯简单的咖啡如何能安放一整天。',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop'
  },
  {
    id: 3,
    title: '纸张的分量',
    date: '2023年9月28日',
    duration: '35 分钟',
    desc: '在数字化世界中，为什么我们仍依恋实体图书馆和手写便签？',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=400&fit=crop'
  }
]

export default function Home() {
  const goToEpisodes = () => {
    Taro.switchTab({ url: '/pages/episodes/index' })
  }

  const goToPlayer = (episode) => {
    Taro.navigateTo({ url: `/pages/player/index?id=${episode.id}` })
  }

  return (
    <ScrollView className='home-page' scrollY>
      {/* 顶部导航 */}
      <View className='top-bar'>
        <View className='top-bar-left'>
          <Text className='menu-icon'>☰</Text>
          <Text className='logo-text'>炉边对话</Text>
        </View>
        <Image
          className='avatar'
          src='https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face'
        />
      </View>

      {/* Hero Section */}
      <View className='hero-section'>
        <View className='hero-image-wrap'>
          <Image
            className='hero-image'
            src='https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=400&h=500&fit=crop'
          />
        </View>
        <View className='hero-content'>
          <Text className='hero-label'>主理人 & 主持人</Text>
          <Text className='hero-title'>艾琳娜·范斯</Text>
          <Text className='hero-desc'>
            探索慢生活、听觉传承以及现代生存中静谧频率的交汇点。备好热茶，拉过椅子，侧耳倾听。
          </Text>
          <View className='hero-buttons'>
            <Button className='btn-primary' onClick={() => goToPlayer(recentEpisodes[0])}>
              ▶ 立即收听
            </Button>
            <Button className='btn-secondary'>赞助支持</Button>
          </View>
        </View>
      </View>

      {/* 分类标签 */}
      <View className='category-section'>
        {categories.map((cat, idx) => (
          <View key={cat} className={`category-chip ${idx === 0 ? 'active' : ''}`}>
            <Text>{cat}</Text>
          </View>
        ))}
      </View>

      {/* 最近节目 */}
      <View className='section-header'>
        <View>
          <Text className='section-title'>最近节目</Text>
          <View className='section-divider' />
        </View>
        <Text className='section-link' onClick={goToEpisodes}>
          查看全部 →
        </Text>
      </View>

      <View className='episode-grid'>
        {recentEpisodes.map((ep) => (
          <View key={ep.id} className='episode-card' onClick={() => goToPlayer(ep)}>
            <Image className='episode-image' src={ep.image} mode='aspectFill' />
            <View className='episode-info'>
              <View className='episode-meta'>
                <Text className='episode-date'>{ep.date}</Text>
                <Text className='episode-duration'>{ep.duration}</Text>
              </View>
              <Text className='episode-title'>{ep.title}</Text>
              <Text className='episode-desc'>{ep.desc}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* 特色引用 */}
      <View className='quote-section'>
        <Text className='quote-mark'>"</Text>
        <Text className='quote-text'>
          "炉火不仅是取暖之地，更是频率的中心——一种美好生活的共振。"
        </Text>
        <Text className='quote-author'>— 炉边对话宣言</Text>
      </View>

      {/* 底部播放器 */}
      <View className='mini-player'>
        <Image
          className='mini-player-img'
          src={recentEpisodes[0].image}
        />
        <View className='mini-player-info'>
          <Text className='mini-player-label'>正在播放</Text>
          <Text className='mini-player-title'>{recentEpisodes[0].title}</Text>
        </View>
        <View className='mini-player-controls'>
          <Text className='control-btn'>⏮</Text>
          <Text className='control-btn play-btn'>⏸</Text>
          <Text className='control-btn'>⏭</Text>
        </View>
      </View>

      {/* 底部安全区域 */}
      <View className='safe-area-bottom' />
    </ScrollView>
  )
}
