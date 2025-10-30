// utils/eventFilters.js

/**
 * 过滤事件，确保归档的事件只对创建者可见
 * @param {Array} events - 事件列表
 * @param {number} currentUserId - 当前登录用户ID
 * @returns {Array} 过滤后的事件列表
 */
export const filterVisibleEvents = (events, currentUserId) => {
  if (!events || !Array.isArray(events)) return [];

  return events.filter((event) => {
    // 如果事件没有 creator 信息，默认显示
    if (!event.creator) return true;

    const isArchived =
      event.close_registration === -1 ||
      (event.start && event.start <= Date.now());

    // 如果事件已归档，只对创建者可见
    if (isArchived) {
      return event.creator.creator_id === currentUserId;
    }

    // 未归档的事件对所有用户可见
    return true;
  });
};

/**
 * 检查单个事件是否对当前用户可见
 * @param {Object} event - 事件对象
 * @param {number} currentUserId - 当前登录用户ID
 * @returns {boolean} 是否可见
 */
export const isEventVisible = (event, currentUserId) => {
  if (!event) return false;

  const isArchived =
    event.close_registration === -1 ||
    (event.start && event.start <= Date.now());

  if (isArchived) {
    return event.creator?.creator_id === currentUserId;
  }

  return true;
};
