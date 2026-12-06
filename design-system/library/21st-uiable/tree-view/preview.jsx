import { useState } from 'react';
import { FileText, Folder, FileSpreadsheet } from 'lucide-react';
import { TreeView, TreeItem, TreeItemRow, TreeItemToggle, TreeItemIcon, TreeItemLabel, TreeItemContent, TreeItemBadge } from './Component';
const File = ({ id, name, level, Icon = FileText }) => (
  <TreeItem value={id} level={level}><TreeItemRow><TreeItemToggle /><TreeItemIcon><Icon /></TreeItemIcon><TreeItemLabel>{name}</TreeItemLabel></TreeItemRow></TreeItem>
);
export default function Preview() {
  const [sel, setSel] = useState('whelen-prices');
  return (
    <div className="w-80 max-w-full rounded-xl border border-border bg-card p-3">
      <TreeView value={sel} onValueChange={setSel} defaultExpandedValues={['vendors', 'whelen']} showGuideLines>
        <TreeItem value="vendors" hasChildren level={0}>
          <TreeItemRow><TreeItemToggle /><TreeItemIcon><Folder /></TreeItemIcon><TreeItemLabel>Vendors</TreeItemLabel><TreeItemBadge>2</TreeItemBadge></TreeItemRow>
          <TreeItemContent>
            <TreeItem value="whelen" hasChildren level={1}>
              <TreeItemRow><TreeItemToggle /><TreeItemIcon><Folder /></TreeItemIcon><TreeItemLabel>Whelen</TreeItemLabel></TreeItemRow>
              <TreeItemContent>
                <File id="whelen-prices" name="2026-price-list.xlsx" level={2} Icon={FileSpreadsheet} />
                <File id="whelen-map" name="MAP-policy.pdf" level={2} />
              </TreeItemContent>
            </TreeItem>
            <TreeItem value="setina" hasChildren level={1}>
              <TreeItemRow><TreeItemToggle /><TreeItemIcon><Folder /></TreeItemIcon><TreeItemLabel>Setina</TreeItemLabel></TreeItemRow>
              <TreeItemContent><File id="setina-cat" name="catalog.csv" level={2} Icon={FileSpreadsheet} /></TreeItemContent>
            </TreeItem>
          </TreeItemContent>
        </TreeItem>
        <File id="notes" name="notes.txt" level={0} />
      </TreeView>
    </div>
  );
}
