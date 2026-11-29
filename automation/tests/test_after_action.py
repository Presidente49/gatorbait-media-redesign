"""Tests for automation/after_action.py on a synthetic Wix-shaped page (no network).

Run: python -m unittest automation/tests/test_after_action.py
"""
import pathlib, sys, unittest

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
import after_action as aa  # noqa: E402

PAGE = '''<html><head><title>Florida Beats State | GatorBait</title>
<meta name="description" content="%s"/>
<script type="application/ld+json">{"@type":"NewsArticle","headline":"x"}</script>
<script type="application/ld+json">{"@graph":[{"@type":"BlogPosting"},{"@type":"Person"}]}</script>
</head><body><p>Nav paragraph outside the body.</p>
<div type="paragraph" data-hook="rcv-block1"></div><p class="a" data-ricos-paragraph="">Florida beat
 Florida State 26-10 in Tallahassee, see <a href="https://www.gatorbaitmedia.com/magazine?x=1">the Magazine</a>.</p>
<h2 class="b">The first half</h2>
<p data-ricos-paragraph="">Stats are <a href="/groups">here</a> and <a href="https://espn.com/x">ESPN</a>.</p>
<div type="last" data-hook="rcv-block-last"></div><p>Footer words</p></body></html>''' % ('x' * 140)


class AfterActionTest(unittest.TestCase):
    def test_parse_post(self):
        r = aa.parse_post(PAGE, 'florida-beat-florida-state')
        self.assertEqual(r['title'], 'Florida Beats State | GatorBait')
        self.assertEqual(r['word_count'], 10 + 3 + 5)
        self.assertTrue(r['keyword_in_first_paragraph'])
        self.assertEqual(r['meta_description_length'], 140)
        self.assertTrue(r['meta_description_ok'])
        self.assertEqual(r['jsonld_types'], ['BlogPosting', 'NewsArticle', 'Person'])
        self.assertEqual(r['internal_links'], 2)
        self.assertEqual(r['internal_links_to'], {'recruiting': False, 'stats': True, 'magazine': True})

    def test_explicit_keyword_missing(self):
        r = aa.parse_post(PAGE, 'florida-beat-florida-state', keyword='Doak Campbell')
        self.assertFalse(r['keyword_in_first_paragraph'])

    def test_sitemap_index_walk(self):
        url = aa.SITE + '/post/florida-beat-florida-state'
        pages = {
            aa.SITE + '/sitemap.xml': '<sitemapindex><sitemap><loc>%s/pages-sitemap.xml</loc></sitemap>'
                                      '<sitemap><loc>%s/blog-posts-sitemap.xml</loc></sitemap></sitemapindex>' % (aa.SITE, aa.SITE),
            aa.SITE + '/blog-posts-sitemap.xml': '<urlset><url><loc>%s</loc></url></urlset>' % url,
            aa.SITE + '/pages-sitemap.xml': '<urlset></urlset>',
        }
        self.assertEqual(aa.in_sitemap(url, get=pages.__getitem__), (True, aa.SITE + '/blog-posts-sitemap.xml'))
        self.assertEqual(aa.in_sitemap(url + '-nope', get=pages.__getitem__), (False, None))


if __name__ == '__main__':
    unittest.main()
