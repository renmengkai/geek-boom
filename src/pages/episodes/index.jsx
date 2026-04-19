import React from 'react'
import Taro from '@tarojs/taro'
import { View, Text, Image, ScrollView } from '@tarojs/components'
import './index.scss'

const episodes = [
  {
    id: 1,
    title: '慢生活的艺术',
    date: '2023年11月14日',
    duration: '42 分钟',
    desc: '探索仪式感十足的咖啡冲泡以及世界醒来前的宁静时刻所蕴含的治愈力量。',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop'
  },
  {
    id: 2,
    title: '黑胶复兴与尘封的律动',
    date: '2023年11月07日',
    duration: '58 分钟',
    desc: '与资深收藏家对话，探讨为何唱片的摩擦声在数字流媒体时代依然如此动人。',
    image: 'https://images.unsplash.com/photo-1603048588665-791ca8aea617?w=400&h=300&fit=crop'
  },
  {
    id: 3,
    title: '草地上的薄雾',
    date: '2023年10月31日',
    duration: '35 分钟',
    desc: '特别的外景录音节目，记录了皮克区日出时的环境音效。',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
  }
]

export default function Episodes() {
  const goToPlayer = (episode) => {
    Taro.navigateTo({ url: `/pages/player/index?id=${episode.id}` })
  }

  return (
    <ScrollView className='episodes-page' scrollY>
      <View className='episodes-header'>
        <Text className='archive-label'>归档</Text>
        <Text className='archive-title'>故事全集</Text>
        <Text className='archive-desc'>
          探索我们的亲密对话、沉思以及炉边的声音。
        </Text>
      </View>

      <View className='filter-section'>
        <View className='filter-btn active'>最新</View>
        <View className='filter-btn'>最早</View>
        <View className='filter-btn icon-btn'>⚙ 筛选</View>
      </View>

      <View className='episode-list'>
        {episodes.map((ep, idx) => (
          <View key={ep.id} className={`episode-item ${idx % 2 === 1 ? 'reverse' : ''}`}>
            <View className='episode-thumb' onClick={() => goToPlayer(ep)}>
              <Image className='episode-thumb-img' src={ep.image} mode='aspectFill' />
            </View>
            <View className='episode-detail'>
              <View className='episode-detail-meta'>
                <Text>{ep.date}</Text>
                <Text className='dot'>•</Text>
                <Text>{ep.duration}</Text>
              </View>
              <Text className='episode-detail-title' onClick={() => goToPlayer(ep)}>
                {ep.title}
              </Text>
              <Text className='episode-detail-desc'>{ep.desc}</Text>
              <View className='episode-actions'>
                <View className='play-circle' onClick={() => goToPlayer(ep)}>
                  <Text>▶</Text>
                </View>
                <Text className='action-icon'>🔖</Text>
                <Text className='action-icon'>↗</Text>
              </View>
            </View>
          </View>
        ))}
      </View>

      <View className='load-more'>
        <Text className='load-more-text'>加载更多章节</Text>
        <View className='load-more-icon'>↓</View>
      </View>

      <View className='safe-area-bottom' />
    </ScrollView>
  )
}
