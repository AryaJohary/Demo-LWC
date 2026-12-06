public with sharing class WireDemoController {
    @AuraEnabled(cacheable=true)
    public static List<String> getSampleItems(String filterText) {
        List<String> allItems = new List<String>{
            'Alpha Item',
            'Beta Item',
            'Gamma Item',
            'Delta Item'
        };

        if (String.isBlank(filterText)) {
            return allItems;
        }

        List<String> matched = new List<String>();
        for (String item : allItems) {
            if (item.toLowerCase().contains(filterText.toLowerCase())) {
                matched.add(item);
            }
        }
        return matched;
    }
}