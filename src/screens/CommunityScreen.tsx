import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  Modal,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import FloatingAIButton from '../components/FloatingAIButton';

const { width, height } = Dimensions.get('window');

interface CommunityGroup {
  id: string;
  name: string;
  icon: string;
  memberCount: number;
  isOnline: boolean;
  lastMessage?: string;
  unreadCount?: number;
  isActive?: boolean;
}

interface Post {
  id: string;
  user: {
    name: string;
    avatar: string;
    isOnline: boolean;
  };
  content: string;
  image?: string;
  timestamp: Date;
  likes: number;
  comments: number;
  isLiked: boolean;
  type: 'text' | 'image' | 'announcement';
}

const CommunityScreen = () => {
  const [selectedGroup, setSelectedGroup] = useState('general');
  const [posts, setPosts] = useState<Post[]>([
    {
      id: '1',
      user: {
        name: 'Sarah Johnson',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop',
        isOnline: true,
      },
      content: 'Just got back from an amazing trip to Bali! The sunsets at Uluwatu were absolutely breathtaking 🌅 Anyone planning to visit soon?',
      image: 'https://images.unsplash.com/photo-1537951592466-5fa1a2371f8c?w=400&h=300&fit=crop',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      likes: 24,
      comments: 8,
      isLiked: false,
      type: 'image',
    },
    {
      id: '2',
      user: {
        name: 'Mike Chen',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop',
        isOnline: true,
      },
      content: 'Pro tip: Always check the weather forecast before booking outdoor activities! Saved me from a rainy day in Tokyo last week ☔',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
      likes: 12,
      comments: 3,
      isLiked: true,
      type: 'text',
    },
    {
      id: '3',
      user: {
        name: 'Travel Admin',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop',
        isOnline: false,
      },
      content: '🚨 Important Update: New safety guidelines for international travel have been posted. Please review them before your next trip!',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
      likes: 45,
      comments: 12,
      isLiked: false,
      type: 'announcement',
    },
  ]);
  const [newPost, setNewPost] = useState('');
  const [showImagePicker, setShowImagePicker] = useState(false);
  const [showGroups, setShowGroups] = useState(false);

  const groups: CommunityGroup[] = [
    {
      id: 'general',
      name: 'General Chat',
      icon: 'chatbubbles',
      memberCount: 1247,
      isOnline: true,
      lastMessage: 'Welcome to our community!',
      unreadCount: 0,
      isActive: true,
    },
    {
      id: 'destinations',
      name: 'Destinations',
      icon: 'location',
      memberCount: 892,
      isOnline: true,
      lastMessage: 'Best places to visit in Europe',
      unreadCount: 3,
    },
    {
      id: 'budget-travel',
      name: 'Budget Travel',
      icon: 'wallet',
      memberCount: 654,
      isOnline: true,
      lastMessage: 'Hostel recommendations',
      unreadCount: 1,
    },
    {
      id: 'solo-travel',
      name: 'Solo Travel',
      icon: 'person',
      memberCount: 423,
      isOnline: false,
      lastMessage: 'Safety tips for solo travelers',
      unreadCount: 0,
    },
    {
      id: 'photography',
      name: 'Photography',
      icon: 'camera',
      memberCount: 789,
      isOnline: true,
      lastMessage: 'Share your best shots!',
      unreadCount: 7,
    },
    {
      id: 'food-travel',
      name: 'Food & Travel',
      icon: 'restaurant',
      memberCount: 567,
      isOnline: true,
      lastMessage: 'Must-try local dishes',
      unreadCount: 2,
    },
  ];

  const handlePost = () => {
    if (newPost.trim() === '') return;

    const post: Post = {
      id: Date.now().toString(),
      user: {
        name: 'You',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop',
        isOnline: true,
      },
      content: newPost,
      timestamp: new Date(),
      likes: 0,
      comments: 0,
      isLiked: false,
      type: 'text',
    };

    setPosts(prev => [post, ...prev]);
    setNewPost('');
  };

  const handleLike = (postId: string) => {
    setPosts(prev =>
      prev.map(post =>
        post.id === postId
          ? {
              ...post,
              isLiked: !post.isLiked,
              likes: post.isLiked ? post.likes - 1 : post.likes + 1,
            }
          : post
      )
    );
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor(diff / (1000 * 60));

    if (hours > 24) {
      const days = Math.floor(hours / 24);
      return days + 'd ago';
    } else if (hours > 0) {
      return hours + 'h ago';
    } else {
      return minutes + 'm ago';
    }
  };

  const renderGroup = (group: CommunityGroup) => (
    <TouchableOpacity
      key={group.id}
      style={[
        styles.groupItem,
        group.isActive && styles.activeGroupItem,
      ]}
      onPress={() => {
        setSelectedGroup(group.id);
        setShowGroups(false);
      }}
    >
      <View style={styles.groupIcon}>
        <Ionicons
          name={group.icon as any}
          size={20}
          color={group.isActive ? '#FFFFFF' : '#667eea'}
        />
      </View>
      <View style={styles.groupInfo}>
        <Text style={[
          styles.groupName,
          group.isActive && styles.activeGroupName,
        ]}>
          {group.name}
        </Text>
        <Text style={styles.groupMembers}>
          {group.memberCount.toLocaleString()} members
        </Text>
      </View>
      {group.unreadCount && group.unreadCount > 0 && (
        <View style={styles.unreadBadge}>
          <Text style={styles.unreadText}>{group.unreadCount.toString()}</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  const renderPost = (post: Post) => (
    <View key={post.id} style={styles.postContainer}>
      <View style={styles.postHeader}>
        <View style={styles.userInfo}>
          <Image source={{ uri: post.user.avatar }} style={styles.userAvatar} />
          <View style={styles.userDetails}>
            <View style={styles.userNameContainer}>
              <Text style={styles.userName}>{post.user.name}</Text>
              {post.user.isOnline && <View style={styles.onlineIndicator} />}
            </View>
            <Text style={styles.postTime}>{formatTime(post.timestamp)}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.moreButton}>
          <Ionicons name="ellipsis-horizontal" size={20} color="#999" />
        </TouchableOpacity>
      </View>

      <Text style={styles.postContent}>{post.content}</Text>

      {post.image && (
        <View style={styles.imageContainer}>
          <Image source={{ uri: post.image }} style={styles.postImage} />
          <TouchableOpacity style={styles.imageOverlay}>
            <Ionicons name="expand" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.postActions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleLike(post.id)}
        >
          <Ionicons
            name={post.isLiked ? 'heart' : 'heart-outline'}
            size={20}
            color={post.isLiked ? '#FF6B6B' : '#999'}
          />
          <Text style={[
            styles.actionText,
            post.isLiked && styles.likedText,
          ]}>
            {post.likes.toString()}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="chatbubble-outline" size={20} color="#999" />
          <Text style={styles.actionText}>{post.comments.toString()}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="share-outline" size={20} color="#999" />
          <Text style={styles.actionText}>Share</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const currentGroup = groups.find(g => g.id === selectedGroup);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
      
      {/* Header */}
      <View style={styles.header}>
        <SafeAreaView style={styles.headerContent}>
          <TouchableOpacity
            style={styles.menuButton}
            onPress={() => setShowGroups(!showGroups)}
          >
            <Ionicons name="menu" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          
          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>Travel Community</Text>
            <Text style={styles.headerSubtitle}>
              {currentGroup ? currentGroup.name : 'General Chat'}
            </Text>
          </View>
          
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.headerButton}>
              <Ionicons name="search" size={20} color="#F9B17A" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerButton}>
              <Ionicons name="notifications" size={20} color="#F9B17A" />
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </View>

      {/* Mobile Layout */}
      <View style={styles.content}>
        {/* Groups Sidebar - Mobile Overlay */}
        {showGroups && (
          <View style={styles.groupsOverlay}>
            <View style={styles.groupsSidebar}>
              <View style={styles.groupsHeader}>
                <Text style={styles.groupsTitle}>Groups</Text>
                <TouchableOpacity onPress={() => setShowGroups(false)}>
                  <Ionicons name="close" size={24} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
              <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.groupsContainer}>
                  {groups.map(renderGroup)}
                </View>
              </ScrollView>
            </View>
          </View>
        )}

        {/* Main Content */}
        <View style={styles.mainContent}>
          {/* Group Header */}
          <View style={styles.groupHeader}>
            <View style={styles.groupHeaderInfo}>
              <Ionicons
                name={currentGroup?.icon as any || 'chatbubbles'}
                size={20}
                color="#667eea"
              />
              <View style={styles.groupHeaderText}>
                <Text style={styles.groupHeaderTitle}>
                  {currentGroup ? currentGroup.name : 'General Chat'}
                </Text>
                <Text style={styles.groupHeaderSubtitle}>
                  {currentGroup ? currentGroup.memberCount.toLocaleString() : '0'} members
                </Text>
              </View>
            </View>
            <TouchableOpacity style={styles.groupSettings}>
              <Ionicons name="settings" size={18} color="#999" />
            </TouchableOpacity>
          </View>

          {/* Posts Feed */}
          <ScrollView
            style={styles.postsContainer}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.postsContent}
          >
            {posts.map(renderPost)}
          </ScrollView>

          {/* Create Post */}
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.createPostContainer}
          >
            <View style={styles.createPostInput}>
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop' }}
                style={styles.createPostAvatar}
              />
              <TextInput
                style={styles.postTextInput}
                placeholder="Share your travel experience..."
                placeholderTextColor="#999"
                value={newPost}
                onChangeText={setNewPost}
                multiline
                maxLength={500}
              />
              <View style={styles.createPostActions}>
                <TouchableOpacity
                  style={styles.createPostButton}
                  onPress={() => setShowImagePicker(true)}
                >
                  <Ionicons name="image" size={18} color="#667eea" />
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.sendPostButton,
                    newPost.trim() ? styles.sendPostButtonActive : styles.sendPostButtonInactive,
                  ]}
                  onPress={handlePost}
                  disabled={!newPost.trim()}
                >
                  <Ionicons
                    name="send"
                    size={16}
                    color={newPost.trim() ? '#FFFFFF' : '#999'}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAvoidingView>
        </View>
      </View>

      {/* Floating AI Button */}
      <FloatingAIButton />

      {/* Image Picker Modal */}
      <Modal
        visible={showImagePicker}
        transparent
        animationType="slide"
        onRequestClose={() => setShowImagePicker(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add Image</Text>
            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => {
                setShowImagePicker(false);
              }}
            >
              <Ionicons name="camera" size={24} color="#667eea" />
              <Text style={styles.modalButtonText}>Take Photo</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => {
                setShowImagePicker(false);
              }}
            >
              <Ionicons name="images" size={24} color="#667eea" />
              <Text style={styles.modalButtonText}>Choose from Gallery</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.modalCancelButton}
              onPress={() => setShowImagePicker(false)}
            >
              <Text style={styles.modalCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1419',
  },
  header: {
    backgroundColor: '#1A1F3A',
    paddingTop: 10,
    paddingBottom: 15,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  menuButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2D3250',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#F5F5DC',
    marginTop: 2,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  headerButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#2D3250',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  content: {
    flex: 1,
  },
  groupsOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    zIndex: 1000,
  },
  groupsSidebar: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: width * 0.8,
    backgroundColor: '#1a1a2e',
    borderRightWidth: 1,
    borderRightColor: 'rgba(102, 126, 234, 0.1)',
  },
  groupsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(102, 126, 234, 0.1)',
  },
  groupsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  groupsContainer: {
    paddingVertical: 20,
  },
  groupItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginHorizontal: 10,
    borderRadius: 12,
  },
  activeGroupItem: {
    backgroundColor: '#667eea',
  },
  groupIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(102, 126, 234, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  groupInfo: {
    flex: 1,
  },
  groupName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#E0E0E0',
    marginBottom: 2,
  },
  activeGroupName: {
    color: '#FFFFFF',
  },
  groupMembers: {
    fontSize: 12,
    color: '#999',
  },
  unreadBadge: {
    backgroundColor: '#FF6B6B',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  unreadText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  mainContent: {
    flex: 1,
    backgroundColor: '#0f1419',
  },
  groupHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(102, 126, 234, 0.1)',
  },
  groupHeaderInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  groupHeaderText: {
    marginLeft: 10,
  },
  groupHeaderTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  groupHeaderSubtitle: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  groupSettings: {
    padding: 6,
  },
  postsContainer: {
    flex: 1,
  },
  postsContent: {
    paddingVertical: 16,
  },
  postContainer: {
    backgroundColor: '#1a1a2e',
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(102, 126, 234, 0.1)',
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 10,
  },
  userDetails: {
    flex: 1,
  },
  userNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    marginRight: 6,
  },
  onlineIndicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#4CAF50',
  },
  postTime: {
    fontSize: 11,
    color: '#999',
    marginTop: 2,
  },
  moreButton: {
    padding: 4,
  },
  postContent: {
    fontSize: 14,
    color: '#E0E0E0',
    lineHeight: 20,
    marginBottom: 10,
  },
  imageContainer: {
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 10,
    position: 'relative',
  },
  postImage: {
    width: '100%',
    height: 180,
  },
  imageOverlay: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  postActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  actionText: {
    fontSize: 12,
    color: '#999',
  },
  likedText: {
    color: '#FF6B6B',
  },
  createPostContainer: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(102, 126, 234, 0.1)',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  createPostInput: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: '#1a1a2e',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: 'rgba(102, 126, 234, 0.2)',
  },
  createPostAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginRight: 10,
  },
  postTextInput: {
    flex: 1,
    fontSize: 14,
    color: '#FFFFFF',
    maxHeight: 80,
    paddingVertical: 4,
  },
  createPostActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  createPostButton: {
    padding: 6,
  },
  sendPostButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendPostButtonActive: {
    backgroundColor: '#667eea',
  },
  sendPostButtonInactive: {
    backgroundColor: '#333',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#1a1a2e',
    borderRadius: 16,
    padding: 20,
    width: width * 0.85,
    borderWidth: 1,
    borderColor: 'rgba(102, 126, 234, 0.2)',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 20,
  },
  modalButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: 'rgba(102, 126, 234, 0.1)',
    marginBottom: 10,
  },
  modalButtonText: {
    fontSize: 14,
    color: '#667eea',
    marginLeft: 10,
    fontWeight: '600',
  },
  modalCancelButton: {
    paddingVertical: 14,
    alignItems: 'center',
  },
  modalCancelText: {
    fontSize: 14,
    color: '#999',
  },
});

export default CommunityScreen;