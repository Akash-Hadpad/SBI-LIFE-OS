"use client";

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface DataItem {
  name: string;
  value: number;
  color: string;
}

interface ProbabilityRingProps {
  data: DataItem[];
  title: string;
  subtitle?: string;
  centerText?: string;
}

export default function ProbabilityRing({ data, title, subtitle, centerText }: ProbabilityRingProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ marginBottom: '16px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--on-surface)' }}>{title}</h3>
        {subtitle && <p style={{ fontSize: '12px', color: 'var(--on-surface-variant)', marginTop: '4px' }}>{subtitle}</p>}
      </div>
      
      <div style={{ flexGrow: 1, position: 'relative', minHeight: '200px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius="60%"
              outerRadius="80%"
              paddingAngle={5}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                borderRadius: '8px', 
                border: 'none', 
                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                background: 'var(--surface-container-lowest)'
              }}
              itemStyle={{ color: 'var(--on-surface)', fontSize: '14px', fontWeight: 600 }}
            />
          </PieChart>
        </ResponsiveContainer>
        
        {centerText && (
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center',
            pointerEvents: 'none'
          }}>
            <span style={{ fontSize: '24px', fontWeight: 700, color: 'var(--primary)' }}>{centerText}</span>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '16px', justifyContent: 'center' }}>
        {data.map((item, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: item.color }}></span>
            <span style={{ fontSize: '12px', color: 'var(--on-surface-variant)', fontWeight: 500 }}>{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
