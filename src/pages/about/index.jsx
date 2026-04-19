import React from 'react'
import Taro from '@tarojs/taro'
import { View, Text, Image, ScrollView } from '@tarojs/components'
import './index.scss'

const socialLinks = [
  { name: 'Instagram', icon: '@', desc: '日常碎片与幕后故事' },
  { name: '周日日志', icon: 'RSS', desc: '每周深度长文' },
  { name: '个人作品集', icon: 'WWW', desc: '设计与其他创作' }
]

const awards = [
  '2022 年度音频艺术奖 — 最佳叙事播客',
  '《每日评论》— 十大文化播客',
  '2021 年度独立播客奖 — 最佳声音设计'
]

const galleryImages = [
  'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1603048588665-791ca8aea617?w=300&h=300&fit=crop'
]

export default function About() {
  const goToHome = () => {
    Taro.switchTab({ url: '/pages/home/index' })
  }

  const goToEpisodes = () => {
    Taro.switchTab({ url: '/pages/episodes/index' })
  }

  return (
    <ScrollView className='about-page' scrollY>
      {/* 顶部导航 */}
      <View className='top-bar'>
        <View className='top-bar-left'>
          <Text className='menu-icon'>☰</Text>
          <Text className='logo-text'>Hearthside</Text>
        </View>
        <Image
          className='avatar'
          src='https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face'
        />
      </View>

      {/* 主编介绍 */}
      <View className='editorial-section'>
        <View className='host-image-wrap'>
          <Image
            className='host-image'
            src='https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop&crop=face'
          />
          <View className='experience-badge'>
            <Text className='badge-label'>始于 2018</Text>
            <Text className='badge-text'>记录那些静谧的瞬间。</Text>
          </View>
        </View>
        <View className='host-intro'>
          <Text className='intro-label'>Hearthside 的声音主角</Text>
          <Text className='intro-name'>Julian Vance</Text>
          <Text className='intro-quote'>
            "我相信，当世界安静到能听见壁炉里木材碎裂的声音时，才是讲述故事的最佳时机。"
          </Text>
        </View>
      </View>

      {/* 简介 */}
      <View className='bio-section'>
        <View className='bio-main'>
          <Text className='bio-title'>一场声音的旅程</Text>
          <Text className='bio-text'>
            Julian Vance 是一位屡获殊荣的讲述者和声音设计师。十多年来，他一直致力于探索人类情感联结与沉浸式音频的交汇点。Hearthside 最初只是佛蒙特州森林小屋里的一个小项目，如今已成长为一个全球性的避风港，为那些追求深度、慢节奏对话的听众提供心灵的慰藉。
          </Text>
          <Text className='bio-text'>
            凭借人类学研究和音乐创作的深厚背景，Julian 将每一次访谈都视为一段鲜活历史的切片。他致力于发掘那些被现代数字化噪音淹没的声音——那些从边缘地带定义文化的匠人、思想家和静默的叛逆者。
          </Text>
          <View className='bio-actions'>
            <View className='btn-primary' onClick={goToEpisodes}>
              <Text>✉ 收听节目</Text>
            </View>
            <View className='btn-secondary'>
              <Text>媒体资料包</Text>
            </View>
          </View>
        </View>

        <View className='bio-side'>
          {/* 社交平台 */}
          <View className='card'>
            <Text className='card-title'>社交平台</Text>
            <View className='social-list'>
              {socialLinks.map((link) => (
                <View key={link.name} className='social-item'>
                  <View className='social-item-left'>
                    <View className='social-icon'>{link.icon}</View>
                    <View>
                      <Text className='social-name'>{link.name}</Text>
                      <Text className='social-desc'>{link.desc}</Text>
                    </View>
                  </View>
                  <Text className='arrow'>→</Text>
                </View>
              ))}
            </View>
          </View>

          {/* 奖项 */}
          <View className='card awards-card'>
            <Text className='card-title awards-title'>获得奖项</Text>
            <View className='awards-list'>
              {awards.map((award, idx) => (
                <View key={idx} className='award-item'>
                  <Text className='star'>★</Text>
                  <Text className='award-text'>{award}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </View>

      {/* 图片网格 */}
      <View className='gallery-section'>
        {galleryImages.map((img, idx) => (
          <Image key={idx} className='gallery-img' src={img} mode='aspectFill' />
        ))}
      </View>

      <View className='safe-area-bottom' />
    </ScrollView>
  )
}
