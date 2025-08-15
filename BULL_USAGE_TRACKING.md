# 🐂 Bull Usage Tracking System - Documentation

## Overview
The Bull Usage Tracking System provides comprehensive monitoring and alerting for bull breeding activity to ensure animal welfare and prevent overuse. This system tracks daily, weekly, and consecutive day usage patterns with automatic warnings and restrictions.

## ✅ Features Implemented

### 1. **Real-time Usage Tracking**
- **Daily Usage Count**: Tracks how many times each bull is used per day
- **Weekly Usage Count**: Monitors weekly breeding sessions (Sunday to Sunday)
- **Consecutive Days**: Calculates consecutive days of usage without rest
- **Usage History**: Visual 7-day usage pattern with color-coded indicators

### 2. **Automated Alert System**
- **🚨 Daily Overuse Alert**: Triggers when bull is used more than once per day (HIGH severity)
- **⚠️ Weekly Overuse Alert**: Triggers when bull exceeds 5 uses per week (HIGH severity)  
- **📅 Consecutive Days Alert**: Triggers after 3+ consecutive days of use (MEDIUM severity)
- **⚡ Warning Alert**: Early warning when approaching weekly limit (4-5 uses - LOW severity)

### 3. **Enhanced Bull Selection Interface**
- **Smart Dropdown Sorting**: Healthy bulls appear first, overused bulls at bottom
- **Visual Status Indicators**:
  - 📅 Used today
  - ⚡ Approaching limit (4-5 weekly uses)
  - ⚠️ Overused (daily >1, weekly >5, or 3+ consecutive days)
- **Inline Usage Information**: Shows usage stats directly in dropdown options
- **Color-coded Options**: Red for overused, orange for approaching limit

### 4. **Form Integration Warnings**
- **Compact Alert Display**: Shows warnings when selecting overused bulls
- **Real-time Validation**: Updates warnings as form data changes
- **Contextual Messages**: Specific alerts for different overuse scenarios
- **Visual Feedback**: Color-coded alerts (red=high, yellow=medium, blue=low)

### 5. **Comprehensive Bull Usage Dashboard**
- **Summary Statistics**: High risk, moderate risk, and healthy bull counts
- **Detailed Usage Table**: Complete overview of all bulls with:
  - Daily usage (current/limit)
  - Weekly usage (current/limit)
  - Consecutive days count
  - Status badges and alerts
  - 7-day visual usage history
- **Interactive Legend**: Explains usage history visualization
- **Tab Integration**: Dedicated "Bull Usage Tracking" tab with alert indicator

## 📊 Usage Tracking Logic

### **Daily Limits**
- **Recommended Maximum**: 1 breeding per day
- **Alert Trigger**: >1 breeding on same day
- **Severity**: HIGH (immediate attention required)

### **Weekly Limits**
- **Recommended Maximum**: 5 breedings per week
- **Warning Threshold**: 4 breedings (approaching limit)
- **Alert Trigger**: >5 breedings in rolling 7-day period
- **Severity**: HIGH for overuse, LOW for approaching limit

### **Consecutive Days Monitoring**
- **Rest Recommendation**: Break every 2-3 days
- **Alert Trigger**: 3+ consecutive days of use
- **Severity**: MEDIUM (rest period recommended)

### **Status Classification**
- **🟢 Healthy**: Within all recommended limits
- **🟡 Moderate Risk**: Approaching limits or needs rest
- **🔴 High Risk**: Exceeding daily/weekly limits

## 🎨 Visual Indicators

### **Dropdown Status Icons**
- **📅**: Bull used today (informational)
- **⚡**: Approaching weekly limit (caution)
- **⚠️**: Bull is overused (warning)

### **Usage History Colors**
- **Gray**: No breeding activity
- **Green**: 1 breeding (normal usage)
- **Yellow**: 2 breedings (caution level)
- **Red**: 3+ breedings (overuse)

### **Alert Severity Colors**
- **Red**: High severity (immediate action needed)
- **Yellow**: Medium severity (attention recommended)
- **Blue**: Low severity (monitoring/early warning)

## 🔧 Technical Implementation

### **Data Structure**
```typescript
interface BullUsageStats {
  bullId: string;
  bullName: string;
  dailyUsage: number;        // Today's usage count
  weeklyUsage: number;       // This week's usage count
  consecutiveDays: number;   // Consecutive days used
  lastUsedDate: string;      // Most recent breeding date
  usageHistory: Array<{      // 7-day visual history
    date: string;
    count: number;
  }>;
  alerts: BullAlert[];       // Active alerts/warnings
}
```

### **Alert Types**
```typescript
type AlertType = 
  | 'DAILY_OVERUSE'     // >1 use per day
  | 'WEEKLY_OVERUSE'    // >5 uses per week  
  | 'CONSECUTIVE_DAYS'  // 3+ consecutive days
  | 'WARNING';          // Approaching limits
```

### **Smart Filtering Algorithm**
1. **Calculate Usage**: Analyze breeding records for each bull
2. **Generate Alerts**: Compare against thresholds and create warnings
3. **Sort Bulls**: Healthy bulls first, then by name, overused bulls last
4. **Apply Indicators**: Add visual cues and status information

## 📋 Sample Usage Scenarios

### **Scenario 1: Normal Bull (Thunder)**
- **Today**: 0 uses
- **This Week**: 2 uses
- **Consecutive**: 0 days
- **Status**: 🟢 Healthy
- **Display**: Standard dropdown option

### **Scenario 2: Overused Bull (King)**
- **Today**: 2 uses ⚠️
- **This Week**: 7 uses ⚠️
- **Consecutive**: 3 days ⚠️
- **Status**: 🔴 High Risk
- **Display**: Red text, warning icon, moved to bottom of dropdown
- **Alerts**: Multiple high/medium severity warnings

### **Scenario 3: Approaching Limit Bull**
- **Today**: 1 use
- **This Week**: 4 uses
- **Consecutive**: 2 days
- **Status**: 🟡 Moderate Risk
- **Display**: Orange text, caution icon
- **Alerts**: Low severity warning about approaching weekly limit

## 🚀 Benefits

### **Animal Welfare**
- **Prevents Overuse**: Automatic alerts protect bull health
- **Ensures Rest**: Tracks consecutive usage and recommends breaks
- **Optimal Breeding**: Maintains peak bull performance

### **Operational Efficiency**
- **Smart Recommendations**: Guides veterinarians to available bulls
- **Visual Workflow**: Quick identification of bull status
- **Preventive Management**: Early warnings prevent problems

### **Data-Driven Decisions**
- **Usage Analytics**: Comprehensive tracking and reporting
- **Pattern Recognition**: Identifies usage trends and issues
- **Performance Optimization**: Balances workload across bulls

## 🔄 Integration Points

### **With Breeding Form**
- **Real-time Validation**: Shows warnings during bull selection
- **Smart Sorting**: Prioritizes healthy bulls in dropdown
- **Contextual Alerts**: Specific warnings for selected bull

### **With Main Dashboard**
- **Tab Indicator**: Red dot shows when bulls are overused
- **Quick Access**: Dedicated bull usage tracking tab
- **Summary Stats**: Overview of bull health status

### **Future Enhancements**
- **API Integration**: Connect to backend for persistent tracking
- **Email Notifications**: Automated alerts for veterinary staff
- **Reporting Dashboard**: Detailed analytics and trends
- **Mobile Alerts**: Push notifications for overuse scenarios

## 📱 User Experience

### **Form Workflow**
1. **Select Bull**: Dropdown shows status indicators and sorting
2. **See Warnings**: Automatic alerts appear for overused bulls
3. **Make Decision**: Choose alternative bull or proceed with warning
4. **Track Usage**: System automatically updates usage statistics

### **Monitoring Workflow**
1. **Check Dashboard**: Bull Usage Tracking tab shows overview
2. **Review Alerts**: Summary cards highlight risk levels
3. **Analyze Patterns**: Usage history shows trends
4. **Take Action**: Adjust breeding schedules based on data

## ✅ Production Ready Features

- **✅ Real-time Tracking**: Immediate usage calculation and alerts
- **✅ Form Integration**: Seamless warnings in breeding form
- **✅ Visual Dashboard**: Comprehensive bull usage overview
- **✅ Smart Sorting**: Intelligent bull selection prioritization
- **✅ Alert System**: Multi-level warning and notification system
- **✅ Usage History**: 7-day visual tracking with color coding
- **✅ Responsive Design**: Works on desktop, tablet, and mobile
- **✅ Error Handling**: Graceful handling of edge cases
- **✅ Sample Data**: Comprehensive test scenarios included

The Bull Usage Tracking System is now **production-ready** and provides comprehensive monitoring and alerting to ensure optimal bull welfare and breeding efficiency! 🐂💝 