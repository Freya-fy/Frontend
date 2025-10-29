/**
 * 过滤掉非当前用户创建的手动归档事件
 * @param {Array} events - 事件列表
 * @param {Number} currentUserId - 当前登录用户ID（可能为null）
 * @returns {Array} 过滤后的事件列表
 */
export function filterVisibleEvents(events, currentUserId) {
  return events.filter((event) => {
    // 不是手动归档的事件，显示
    if (event.close_registration !== -1) {
      return true;
    }

    // 手动归档的事件，只显示自己创建的
    if (!currentUserId) {
      return false; // 未登录用户看不到任何手动归档的事件
    }

    // 检查是否是创建者
    const creatorId = event.creator?.creator_id || event.creator_id;
    return creatorId === currentUserId;
  });
}

/**
 * 检查事件是否已手动归档
 * @param {Object} event - 事件对象
 * @returns {Boolean}
 */
export function isEventManuallyArchived(event) {
  return event.close_registration === -1;
}

/**
 * 检查事件是否已过期（自然归档）
 * @param {Object} event - 事件对象
 * @returns {Boolean}
 */
export function isEventExpired(event) {
  const nowMs = Date.now();
  return event.start <= nowMs;
}
